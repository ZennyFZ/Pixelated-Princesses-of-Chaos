import { ArrowUpRight } from "lucide-react";
import {
  getReviewExcerpt,
  getReviewTitle,
  type Review,
} from "@/lib/reviews";
import { CURATOR_URL } from "./data";

type ReviewListProps = {
  reviews: Review[];
};

export function ReviewList({ reviews }: ReviewListProps) {
  return (
    <div className="review-list" aria-label="Latest reviews">
      {reviews.map((review, index) => {
        const title = getReviewTitle(review);

        return (
          <article className="review-row" key={`${title}-${index}`}>
            <span className="review-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <img
              className="review-thumb"
              src={review.imgSrc || "/Logo.jpg"}
              alt=""
              loading="lazy"
            />
            <div className="review-row-copy">
              <h3>{title}</h3>
              <p>{getReviewExcerpt(review.text)}</p>
            </div>
            <a
              className="review-arrow"
              href={CURATOR_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${title} on Steam`}
            >
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </article>
        );
      })}
    </div>
  );
}
