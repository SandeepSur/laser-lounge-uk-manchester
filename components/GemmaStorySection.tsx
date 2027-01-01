"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/data/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function GemmaStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const words = SITE.gemmaStory.quote.split(" ");

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const wordEls = el.querySelectorAll<HTMLElement>("[data-story-word]");
        if (!wordEls.length) return;

        gsap.set(wordEls, { opacity: 0.2 });

        gsap.to(wordEls, {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "center 45%",
            scrub: 0.4,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-white py-24 sm:py-32 text-olive">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <blockquote>
          <p className="font-display text-4xl sm:text-5xl lg:text-[62px] leading-[1.06] text-olive">
            “
            {words.map((word, index) => (
              <span key={`${word}-${index}`} data-story-word>
                {word}
                {index < words.length - 1 ? " " : ""}
              </span>
            ))}
            ”
          </p>
        </blockquote>

        <div className="mt-8 flex flex-col gap-1 text-sm text-olive/80 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium text-olive">{SITE.gemmaStory.credit}</p>
          <p className="text-xs text-olive/60">{SITE.gemmaStory.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
