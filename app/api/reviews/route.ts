import * as cheerio from "cheerio";
import type { Review } from "@/lib/reviews";

// Always run on request; caching is handled in-process below.
export const dynamic = "force-dynamic";

const CURATOR_URL = "https://store.steampowered.com/curator/45773453/";
const CACHE_TTL_MS = 10 * 60 * 1000;
const FETCH_TIMEOUT_MS = 10 * 1000;

type CacheEntry = { reviews: Review[]; expiresAt: number };

// Module-scoped state lives for the lifetime of the Node server process.
let cached: CacheEntry | null = null;
let inFlight: Promise<Review[]> | null = null;

function getHighResolutionImage(source: string | undefined) {
  if (!source) return null;

  const imageUrl = source.split("?")[0];
  const smallHeader = "header_292x136.jpg";

  if (!imageUrl.endsWith(smallHeader)) return imageUrl;

  const hasAssetHash = /\/apps\/\d+\/[^/]+\/header_292x136\.jpg$/.test(
    imageUrl,
  );

  return imageUrl.replace(
    smallHeader,
    hasAssetHash ? "header.jpg" : "capsule_616x353.jpg",
  );
}

async function fetchReviews(): Promise<Review[]> {
  const response = await fetch(CURATOR_URL, {
    cache: "no-store",
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Steam responded with HTTP ${response.status}`);
  }

  const html = await response.text();

  const $ = cheerio.load(html);
  const reviews: Review[] = [];

  $(".recommendation_desc").each((i, el) => {
    const text = $(el).text().trim();

    const img = $(el)
      .closest(".recommendation")
      .find(".capsule.smallcapsule img")
      .first();

    reviews.push({
      text,
      imgSrc: getHighResolutionImage(img.attr("src")),
      imgAlt: img.attr("alt") || null,
    });
  });

  return reviews;
}

// Returns fresh cached reviews, or fetches once even under concurrent requests.
function getReviews(): Promise<Review[]> {
  if (cached && cached.expiresAt > Date.now()) {
    return Promise.resolve(cached.reviews);
  }

  if (!inFlight) {
    inFlight = fetchReviews()
      .then((reviews) => {
        cached = { reviews, expiresAt: Date.now() + CACHE_TTL_MS };
        return reviews;
      })
      .finally(() => {
        inFlight = null;
      });
  }

  return inFlight;
}

export async function GET() {
  try {
    const reviews = await getReviews();
    return Response.json(reviews);
  } catch (error) {
    // Serve the last good result if Steam is temporarily unavailable.
    if (cached) return Response.json(cached.reviews);

    return Response.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}
