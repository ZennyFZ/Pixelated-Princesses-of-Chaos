export type Review = {
  text: string;
  imgSrc: string | null;
  imgAlt: string | null;
};

export function getReviewExcerpt(text: string) {
  const cleanText = text.replace(/\s+/g, " ").trim();

  return cleanText.length > 170
    ? `${cleanText.slice(0, 170).trim()}…`
    : cleanText;
}

export function getReviewTitle(review: Review) {
  return review.imgAlt?.trim() || "Untitled review";
}
