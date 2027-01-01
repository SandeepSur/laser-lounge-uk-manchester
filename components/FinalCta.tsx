"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE, getMessageLink, getPhoneHref } from "@/data/site";
import { StubbleField } from "@/components/StubbleField";
import { Reveal } from "@/components/Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function FinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const messageLink = getMessageLink();
  const phoneHref = getPhoneHref();

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const line = el.querySelector<SVGLineElement>("[data-stubble-line]");
        const thinStrokes = Array.from(
          el.querySelectorAll<SVGLineElement>('[data-stubble-stroke="thin"]')
        );

        if (!line) return;

        gsap.set(line, { attr: { x1: 0, x2: 0 }, strokeOpacity: 0.9 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            once: true,
          },
        });

        tl.to(line, {
          attr: { x1: 800, x2: 800 },
          duration: 1.0,
          ease: "power2.inOut",
          onUpdate: function () {
            const currentX = this.progress() * 800;
            for (const stroke of thinStrokes) {
              const sx = Number(stroke.dataset.stubbleX ?? "0");
              if (sx <= currentX) {
                stroke.style.opacity = "0";
              }
            }
          },
        }).to(
          line,
          {
            strokeOpacity: 0,
            duration: 0.25,
          },
          "-=0.1"
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative overflow-hidden bg-olive py-24 sm:py-32 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-64 sm:h-80 z-0"
      >
        <StubbleField
          className="h-full w-full"
          strokeColor="var(--color-stone)"
          strokeOpacity={0.18}
          count={180}
          seed={63}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-[72px] leading-[0.98] text-white">
            {SITE.finalCta.heading}
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={messageLink.href}
              target={messageLink.target}
              rel={messageLink.rel}
              className="inline-flex items-center justify-center rounded-full bg-leather px-8 py-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {SITE.finalCta.primaryCta}
            </a>
            <a
              href={phoneHref}
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-transparent px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {SITE.finalCta.secondaryCta}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
