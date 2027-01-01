"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/data/site";
import { StubbleField } from "@/components/StubbleField";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface HowItWorksClientProps {
  imageSlot: ReactNode;
}

export function HowItWorksClient({ imageSlot }: HowItWorksClientProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stepEls = el.querySelectorAll<HTMLElement>("[data-how-step]");
          const group1 = el.querySelectorAll<SVGLineElement>(
            '[data-stubble-group="1"]'
          );
          const group2 = el.querySelectorAll<SVGLineElement>(
            '[data-stubble-group="2"]'
          );
          const group3 = el.querySelectorAll<SVGLineElement>(
            '[data-stubble-group="3"]'
          );
          const group4 = el.querySelectorAll<SVGLineElement>(
            '[data-stubble-group="4"]'
          );

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "+=140%",
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
            },
          });

          // Highlight steps and progressively thin stubble across the 4 steps
          // (leaving data-stubble-stroke="keep" = 1 in 5 strokes untouched)
          tl.to(group1, { opacity: 0.04, duration: 1 }, 0)
            .to(stepEls[0], { opacity: 1, duration: 0.5 }, 0)
            .to(group2, { opacity: 0.04, duration: 1 }, 1)
            .to(stepEls[1], { opacity: 1, duration: 0.5 }, 1)
            .to(group3, { opacity: 0.04, duration: 1 }, 2)
            .to(stepEls[2], { opacity: 1, duration: 0.5 }, 2)
            .to(group4, { opacity: 0.04, duration: 1 }, 3)
            .to(stepEls[3], { opacity: 1, duration: 0.5 }, 3);
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="how"
      className="bg-stone py-20 sm:py-28 text-olive overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-moss">
              How it works
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] leading-[0.98] text-olive">
              {SITE.howItWorks.heading}
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-olive/85">
              {SITE.howItWorks.text}
            </p>

            <div className="mt-8">{imageSlot}</div>

            <div className="mt-6 h-16 w-full overflow-hidden border-t border-olive/15 pt-2">
              <StubbleField
                className="h-full w-full"
                strokeColor="var(--color-olive)"
                strokeOpacity={0.45}
                count={150}
                seed={91}
                showSweepLine={false}
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <ol className="divide-y divide-olive/20 border-y border-olive/20">
              {SITE.howItWorks.steps.map((step, index) => (
                <li
                  key={step.title}
                  data-how-step
                  className="py-7 sm:py-8 grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="sm:col-span-2 text-xs font-semibold uppercase tracking-[0.18em] text-moss">
                    0{index + 1}
                  </span>
                  <h3 className="sm:col-span-4 font-display text-3xl text-olive">
                    {step.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm sm:text-base leading-relaxed text-olive/85">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
