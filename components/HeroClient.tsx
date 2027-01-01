"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SITE, getMessageLink } from "@/data/site";
import { StubbleField } from "@/components/StubbleField";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

interface HeroClientProps {
  imageSlot: ReactNode;
}

export function HeroClient({ imageSlot }: HeroClientProps) {
  const rootRef = useRef<HTMLElement>(null);
  const messageLink = getMessageLink();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const line = root.querySelector<SVGLineElement>("[data-stubble-line]");
        const thinStrokes = Array.from(
          root.querySelectorAll<SVGLineElement>('[data-stubble-stroke="thin"]')
        );
        const textItems = root.querySelectorAll<HTMLElement>("[data-hero-rise]");

        gsap.set(textItems, { opacity: 0, y: 24 });

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (line) {
          gsap.set(line, { attr: { x1: 0, x2: 0 }, strokeOpacity: 0.9 });
          tl.to(line, {
            attr: { x1: 800, x2: 800 },
            duration: 0.85,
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
        }

        tl.to(
          textItems,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
          },
          "-=0.35"
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-stone text-olive"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 py-8 sm:py-10 lg:min-h-[calc(100svh-76px)] lg:max-h-[760px] lg:grid-cols-12 lg:gap-10 lg:py-8">
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 -top-6 h-56 sm:h-64 lg:h-72 z-0"
            >
              <StubbleField
                className="h-full w-full"
                strokeColor="var(--color-olive)"
                strokeOpacity={0.18}
                count={170}
                seed={17}
              />
            </div>

            <div className="relative z-10">
              <p
                data-hero-rise
                className="text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-moss"
              >
                {SITE.hero.eyebrow}
              </p>

              <h1
                data-hero-rise
                className="mt-3 font-display text-5xl sm:text-6xl lg:text-[74px] xl:text-[82px] leading-[0.95] tracking-tight text-olive"
              >
                <span className="block">{SITE.hero.h1Line1}</span>
                <span className="block italic">{SITE.hero.h1Line2}</span>
              </h1>

              <p
                data-hero-rise
                className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-olive/85"
              >
                {SITE.hero.sub}
              </p>

              <div
                data-hero-rise
                className="mt-6 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href={messageLink.href}
                  target={messageLink.target}
                  rel={messageLink.rel}
                  className="inline-flex items-center justify-center rounded-full bg-leather px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                >
                  {SITE.hero.primaryCta}
                </a>
                <Link
                  href={SITE.hero.secondaryHref}
                  className="inline-flex items-center justify-center rounded-full border border-olive/35 bg-transparent px-7 py-3.5 text-sm font-semibold text-olive transition-colors hover:bg-olive hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                >
                  {SITE.hero.secondaryCta}
                </Link>
              </div>

              <p
                data-hero-rise
                className="mt-5 text-sm font-medium text-olive/85"
              >
                {SITE.ratings.google.label}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:-mr-10 xl:-mr-16">
            <div className="mx-auto w-full max-w-[420px] lg:ml-auto lg:max-w-[460px]">
              {imageSlot}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
