"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  AREAS,
  AREA_GROUPS,
  formatAreaPrice,
} from "@/data/areas";
import { getMessageLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";

interface AreasSectionClientProps {
  areaImages: Record<string, ReactNode>;
}

export function AreasSectionClient({ areaImages }: AreasSectionClientProps) {
  const [activeSlug, setActiveSlug] = useState<string>(AREAS[0].slug);
  const messageLink = getMessageLink();

  return (
    <section id="areas" className="bg-stone py-20 sm:py-28 text-olive">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-moss">
            Treatment areas
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] text-olive">
            Start with one. Add more later.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-10">
            {AREA_GROUPS.map((group) => {
              const items = AREAS.filter((area) => area.group === group);
              return (
                <div key={group}>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-moss pb-3 border-b border-olive/20">
                    {group}
                  </h3>
                  <ul className="divide-y divide-olive/15">
                    {items.map((area) => {
                      const isActive = activeSlug === area.slug;
                      const priceText = formatAreaPrice(area);
                      return (
                        <li key={area.slug}>
                          <Link
                            href={`/areas/${area.slug}`}
                            onMouseEnter={() => setActiveSlug(area.slug)}
                            onFocus={() => setActiveSlug(area.slug)}
                            className="group flex items-center justify-between gap-4 py-4 sm:py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                          >
                            <div>
                              <span
                                className={`font-display text-3xl sm:text-4xl transition-colors ${
                                  isActive
                                    ? "text-leather"
                                    : "text-olive group-hover:text-leather"
                                }`}
                              >
                                {area.name}
                              </span>
                              <span className="mt-1 block text-sm text-olive/70">
                                {area.cardLine}
                              </span>
                            </div>

                            <div className="flex items-center gap-4 shrink-0">
                              <span className="text-xs sm:text-sm font-medium text-olive/75">
                                {priceText}
                              </span>
                              <ArrowRight
                                className="h-4 w-4 text-olive/60 transition-transform group-hover:translate-x-1 group-hover:text-leather"
                                strokeWidth={1.75}
                              />
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="w-full max-w-[420px] ml-auto">
              {areaImages[activeSlug]}
            </div>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col gap-5 border-t border-olive/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base sm:text-lg text-olive/85">
              Message for prices. Beckie will quote for the areas you want.
            </p>
            <a
              href={messageLink.href}
              target={messageLink.target}
              rel={messageLink.rel}
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-leather px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
            >
              Message Beckie
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
