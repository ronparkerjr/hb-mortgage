import React, { useState } from "react";
import { Star, ExternalLink, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlatformBadge, ReviewCard } from "@/components/ReviewCard";
import { cn } from "@/lib/utils";
import {
  ALL_REVIEWS,
  GOOGLE_REVIEWS,
  REVIEW_SOURCES,
  ZILLOW_REVIEWS,
  reviewsFor,
  type ReviewPlatform,
} from "@/lib/reviews";

type FilterId = "all" | ReviewPlatform;

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All reviews" },
  { id: "google", label: "Google" },
  { id: "zillow", label: "Zillow" },
];

const SOURCE_ORDER: ReviewPlatform[] = ["google", "zillow"];

interface ReviewsSectionProps {
  /** Reviews shown per filter view (default: 6). Pass 0 to show every review. */
  limit?: number;
}

/**
 * Combined client reviews from every platform HB is reviewed on.
 * Data lives in `src/lib/reviews.ts` — nothing here is generated copy.
 */
export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  limit = 6,
}) => {
  const [filter, setFilter] = useState<FilterId>("all");
  const pool = reviewsFor(filter);
  const displayedReviews = limit > 0 ? pool.slice(0, limit) : pool;

  return (
    <section
      className="section relative overflow-hidden scroll-mt-28 bg-primary/5"
      id="client-reviews"
    >
      <div className="container-hb">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Verified client feedback
          </div>

          <h2 className="mt-4 h2">What our clients say</h2>

          <p className="mt-3 lead">
            Real feedback from Maine and New Hampshire buyers and homeowners who
            worked directly with our team &mdash; collected on Google and
            Zillow.
          </p>
        </div>

        {/* Per-platform rating summary */}
        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          {SOURCE_ORDER.map((platform) => {
            const source = REVIEW_SOURCES[platform];
            return (
              <div
                key={platform}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius)] border border-border bg-background/95 p-4 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <PlatformBadge platform={platform} className="h-9 w-9" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-display text-lg font-extrabold text-foreground">
                        {source.rating.toFixed(1)}
                      </span>
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-amber-400"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {source.reviewCount} {source.label} reviews
                    </p>
                  </div>
                </div>

                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-xs"
                >
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-primary" />
                    Read on {source.label}
                  </a>
                </Button>
              </div>
            );
          })}
        </div>

        {/* Platform filter */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Filter reviews by platform"
        >
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                filter === id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Review grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Footnote */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>
            Verified reviews for{" "}
            <span className="font-semibold text-foreground">
              Home Base Mortgage Group, LLC
            </span>{" "}
            in Saco, ME &mdash; sourced from Google and Zillow.
          </p>
          <p>
            {GOOGLE_REVIEWS.length} Google reviews &middot;{" "}
            {REVIEW_SOURCES.zillow.reviewCount} Zillow reviews &middot;{" "}
            {ALL_REVIEWS.length} shown here
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
