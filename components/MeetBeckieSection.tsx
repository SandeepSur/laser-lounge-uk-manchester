import type { ReactNode } from "react";
import { SITE, getMessageLink, getPhoneHref } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function MeetBeckieSection({ portrait }: { portrait: ReactNode }) {
  const messageLink = getMessageLink();
  const phoneHref = getPhoneHref();

  return (
    <section id="owner" className="bg-white py-24 sm:py-32 text-olive overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal
            variant="image"
            className="lg:col-span-5 lg:-ml-10 xl:-ml-16"
          >
            <div className="mx-auto w-full max-w-[440px] lg:mr-auto lg:max-w-none">
              {portrait}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-moss">
              {SITE.owner.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[58px] leading-[0.98] text-olive">
              {SITE.owner.heading}
            </h2>

            <div className="mt-6 space-y-4 max-w-xl text-base sm:text-lg leading-relaxed text-olive/85">
              {SITE.owner.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 border-l-2 border-moss pl-5 max-w-xl">
              <p className="font-display text-2xl sm:text-[28px] leading-snug text-olive">
                “{SITE.owner.quote}”
              </p>
              <footer className="mt-2 text-sm font-medium text-olive/75">
                – {SITE.owner.quoteAuthor}
              </footer>
            </blockquote>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={messageLink.href}
                target={messageLink.target}
                rel={messageLink.rel}
                className="inline-flex items-center justify-center rounded-full bg-leather px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
              >
                {SITE.owner.primaryCta}
              </a>
              <a
                href={phoneHref}
                className="inline-flex items-center justify-center rounded-full border border-olive/35 bg-transparent px-7 py-3.5 text-sm font-semibold text-olive transition-colors hover:bg-olive hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
              >
                {SITE.owner.secondaryCta}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
