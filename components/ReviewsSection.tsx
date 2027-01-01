"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { REVIEWS } from "@/data/reviews";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 400);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section id="reviews" className="bg-stone py-20 sm:py-28 text-olive">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-8 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-moss">
                Reviews
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] text-olive">
                {SITE.ratings.google.plainLabel}
              </h2>
              <div className="mt-4 flex items-center gap-1.5" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-leather text-leather"
                  />
                ))}
                <span className="ml-2 text-sm font-medium text-olive/80">
                  Google reviews
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                aria-label="Previous review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-olive/35 bg-transparent text-olive transition-colors hover:bg-olive hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                aria-label="Next review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-olive/35 bg-transparent text-olive transition-colors hover:bg-olive hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          className="mt-2 flex gap-8 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {REVIEWS.map((review, index) => (
            <Reveal
              key={review.author}
              delay={Math.min(index, 2) * 0.08}
              className="snap-start shrink-0 w-[85%] sm:w-[45%] lg:w-[31%] flex"
            >
              <article className="flex w-full flex-col justify-between border-t border-olive/25 pt-6 text-olive">
                <p className="font-display text-2xl sm:text-[26px] leading-snug text-olive">
                  “{review.text}”
                </p>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-olive/15 pt-4 text-sm font-medium text-olive/80">
                  <span>{review.author}</span>
                  <span className="text-xs uppercase tracking-[0.14em] text-moss">
                    {review.source}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {SITE.googleReviewsUrl ? (
          <Reveal delay={0.1}>
            <div className="mt-8">
              <a
                href={SITE.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-leather px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
              >
                Read all reviews on Google
              </a>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
