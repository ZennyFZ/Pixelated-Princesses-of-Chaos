import { ArrowUpRight } from "lucide-react";
import {
  getReviewExcerpt,
  getReviewTitle,
  type Review,
} from "@/lib/reviews";
import { CURATOR_URL } from "./data";

type FeaturedReviewProps = {
  review: Review;
};

export function FeaturedReview({ review }: FeaturedReviewProps) {
  return (
    <article className="featured-review">
      <div className="featured-cover-wrap">
        <img
          className="featured-cover"
          src={review.imgSrc || "/Logo.jpg"}
          alt={getReviewTitle(review)}
        />
      </div>
      <div className="featured-copy">
        <p className="review-meta">Latest review · Steam curator feed</p>
        <h3>{getReviewTitle(review)}</h3>
        <blockquote>{getReviewExcerpt(review.text)}</blockquote>
        <a
          className="inline-link"
          href={CURATOR_URL}
          target="_blank"
          rel="noreferrer"
        >
          Read it on Steam <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
    </article>
  );
}
