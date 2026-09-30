import * as cheerio from "cheerio";
import type { Review } from "@/lib/reviews";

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

export async function GET() {
  try {
    const url = "https://store.steampowered.com/curator/45773453/";
    const response = await fetch(url, { cache: "no-store" });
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

    return Response.json(reviews);
  } catch (error) {
    return Response.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}
