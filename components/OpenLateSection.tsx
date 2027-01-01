"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE, getOpenLateHeading } from "@/data/site";
import { Reveal } from "@/components/Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const CHART_START = 9;
const CHART_END = 21;
const CHART_SPAN = CHART_END - CHART_START;

export function OpenLateSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [todayName, setTodayName] = useState<string>("");
  const heading = getOpenLateHeading();

  useEffect(() => {
    const londonDay = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      weekday: "long",
    }).format(new Date());
    setTodayName(londonDay);
  }, []);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bars = el.querySelectorAll<HTMLElement>("[data-hours-bar]");
        if (!bars.length) return;

        gsap.set(bars, { scaleX: 0, transformOrigin: "left center" });

        gsap.to(bars, {
          scaleX: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="bg-leather py-20 sm:py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/75">
              Opening hours
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.0] text-white">
              {heading}
            </h2>
            <p className="mt-5 max-w-md text-base sm:text-lg leading-relaxed text-white/85">
              {SITE.openLate.text}
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="mb-3 grid grid-cols-12 items-center text-[11px] font-medium uppercase tracking-[0.16em] text-white/65">
              <span className="col-span-3 sm:col-span-2">Day</span>
              <span className="col-span-6 sm:col-span-7 flex justify-between px-1">
                <span>9am</span>
                <span>3pm</span>
                <span>9pm</span>
              </span>
              <span className="col-span-3 text-right">Hours</span>
            </div>

            <ul className="divide-y divide-white/15 border-y border-white/15">
              {SITE.openingHours.map((entry) => {
                const isToday = todayName === entry.day;
                const clampedStart = Math.max(CHART_START, entry.openHour);
                const clampedEnd = Math.min(CHART_END, entry.closeHour);
                const leftPct =
                  ((clampedStart - CHART_START) / CHART_SPAN) * 100;
                const widthPct =
                  Math.max(0, (clampedEnd - clampedStart) / CHART_SPAN) * 100;

                return (
                  <li
                    key={entry.day}
                    className={`grid grid-cols-12 items-center gap-2 py-3.5 sm:py-4 transition-colors ${
                      isToday ? "bg-white/10 px-2 -mx-2" : ""
                    }`}
                  >
                    <div className="col-span-3 sm:col-span-2 flex items-center gap-2">
                      <span
                        className={`text-sm ${
                          isToday
                            ? "font-bold text-white"
                            : "font-medium text-white/85"
                        }`}
                      >
                        <span className="sm:hidden">{entry.shortDay}</span>
                        <span className="hidden sm:inline">{entry.day}</span>
                      </span>
                      {isToday ? (
                        <span className="hidden md:inline-block text-[10px] uppercase tracking-[0.14em] text-stone/90">
                          Today
                        </span>
                      ) : null}
                    </div>

                    <div className="col-span-6 sm:col-span-7 px-1">
                      <div className="relative h-3 w-full bg-white/15 overflow-hidden">
                        <div
                          data-hours-bar
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`,
                          }}
                          className={`absolute inset-y-0 ${
                            isToday ? "bg-white" : "bg-stone/90"
                          }`}
                        />
                      </div>
                    </div>

                    <span
                      className={`col-span-3 text-right text-xs sm:text-sm tabular-nums ${
                        isToday
                          ? "font-semibold text-white"
                          : "font-normal text-white/85"
                      }`}
                    >
                      {entry.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
