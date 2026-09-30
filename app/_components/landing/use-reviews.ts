"use client";

import { useEffect, useState } from "react";
import type { Review } from "@/lib/reviews";
import { fallbackReviews } from "./data";

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>(fallbackReviews);

  useEffect(() => {
    let active = true;

    const loadReviews = async () => {
      try {
        const response = await fetch("/api/reviews", { cache: "no-store" });

        if (!response.ok) return;

        const liveReviews = (await response.json()) as unknown;

        if (active && Array.isArray(liveReviews) && liveReviews.length > 0) {
          setReviews(liveReviews.slice(0, 6) as Review[]);
        }
      } catch {
        // Keep the local fallback reviews when the curator feed is unavailable.
      }
    };

    void loadReviews();

    return () => {
      active = false;
    };
  }, []);

  return reviews;
}
