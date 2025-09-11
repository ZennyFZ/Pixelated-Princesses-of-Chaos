import * as cheerio from "cheerio";
import axios from "axios";

export interface RecentReview {
  text: string;
  imgSrc: string | null;
  imgAlt: string | null;
}

export async function GET() {
  try {
    const url = "https://store.steampowered.com/curator/45773453/";
    const response = await fetch(url, { cache: "no-store" });
    const html = await response.text();

    const $ = cheerio.load(html);
    const reviews: RecentReview[] = [];

    $(".recommendation_desc").each((i, el) => {
      const text = $(el).text().trim();

      const img = $(el)
        .closest(".recommendation")
        .find(".capsule.smallcapsule img")
        .first();

      reviews.push({
        text,
        imgSrc: img.attr("src") || null,
        imgAlt: img.attr("alt") || null,
      });
    });

    return Response.json(reviews);
  } catch (error) {
    return Response.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}
