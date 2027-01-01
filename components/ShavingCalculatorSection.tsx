"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SITE, getMessageLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function ShavingCalculatorSection() {
  const [minutes, setMinutes] = useState<number>(SITE.calculator.minutesDefault);
  const [times, setTimes] = useState<number>(SITE.calculator.timesDefault);
  const rawHours = (minutes * times * 52) / 60;
  const targetRounded = Math.round(rawHours);

  const [displayHours, setDisplayHours] = useState<number>(targetRounded);
  const counterRef = useRef<{ val: number }>({ val: targetRounded });
  const messageLink = getMessageLink();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      counterRef.current.val = targetRounded;
      setDisplayHours(targetRounded);
      return;
    }

    const tween = gsap.to(counterRef.current, {
      val: targetRounded,
      duration: 0.35,
      ease: "power2.out",
      onUpdate: () => {
        setDisplayHours(Math.round(counterRef.current.val));
      },
    });

    return () => {
      tween.kill();
    };
  }, [targetRounded]);

  const resultLabel =
    rawHours < 1
      ? "Under 1 hour a year"
      : `${displayHours} ${displayHours === 1 ? "hour" : "hours"} a year`;

  return (
    <section
      data-theme="dark"
      className="bg-olive py-20 sm:py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.0] text-white">
              {SITE.calculator.heading}
            </h2>

            <div className="mt-10 space-y-8 max-w-md">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="calc-minutes"
                    className="text-sm font-medium text-white/90"
                  >
                    {SITE.calculator.minutesLabel}
                  </label>
                  <span className="text-lg font-semibold tabular-nums text-white">
                    {minutes} min
                  </span>
                </div>
                <input
                  id="calc-minutes"
                  type="range"
                  min={SITE.calculator.minutesMin}
                  max={SITE.calculator.minutesMax}
                  step={1}
                  value={minutes}
                  onChange={(e) => setMinutes(Number(e.target.value))}
                  className="ll-slider mt-4"
                />
                <div className="mt-2 flex justify-between text-xs text-white/60">
                  <span>{SITE.calculator.minutesMin} min</span>
                  <span>{SITE.calculator.minutesMax} min</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="calc-times"
                    className="text-sm font-medium text-white/90"
                  >
                    {SITE.calculator.timesLabel}
                  </label>
                  <span className="text-lg font-semibold tabular-nums text-white">
                    {times} {times === 1 ? "time" : "times"}
                  </span>
                </div>
                <input
                  id="calc-times"
                  type="range"
                  min={SITE.calculator.timesMin}
                  max={SITE.calculator.timesMax}
                  step={1}
                  value={times}
                  onChange={(e) => setTimes(Number(e.target.value))}
                  className="ll-slider mt-4"
                />
                <div className="mt-2 flex justify-between text-xs text-white/60">
                  <span>{SITE.calculator.timesMin}</span>
                  <span>{SITE.calculator.timesMax}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-12">
            <div aria-live="polite" aria-atomic="true">
              <p className="font-display text-5xl sm:text-6xl lg:text-[76px] leading-[0.98] tabular-nums text-white">
                {resultLabel}
              </p>
            </div>
            <p className="mt-4 text-lg text-white/80">
              {SITE.calculator.subLine}
            </p>

            <div className="mt-8">
              <a
                href={messageLink.href}
                target={messageLink.target}
                rel={messageLink.rel}
                className="inline-flex items-center justify-center rounded-full bg-leather px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {SITE.calculator.cta}
              </a>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-white/65">
              {SITE.calculator.disclaimer}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
