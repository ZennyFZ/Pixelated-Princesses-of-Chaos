"use client";

import { ArrowUpRight } from "lucide-react";
import { CURATOR_URL, fallbackReviews } from "./data";
import { FeaturedReview } from "./featured-review";
import { ReviewList } from "./review-list";
import { SectionHeading } from "./section-heading";
import { useReviews } from "./use-reviews";

export function ReviewsSection() {
  const reviews = useReviews();
  const featuredReview = reviews[0] ?? fallbackReviews[0];

  return (
    <section
      className="section reviews-section"
      id="reviews"
      aria-labelledby="reviews-title"
    >
      <SectionHeading
        eyebrow="The review logbook"
        title="Good games. Bad decisions."
        titleId="reviews-title"
        trailing={
          <a
            className="quiet-link"
            href={CURATOR_URL}
            target="_blank"
            rel="noreferrer"
          >
            Open the curator page <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        }
      />

      <FeaturedReview review={featuredReview} />
      <ReviewList reviews={reviews} />
    </section>
  );
}
