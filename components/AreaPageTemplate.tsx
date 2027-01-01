import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AREAS,
  AREA_PAGE_COPY,
  formatAreaPrice,
  type AreaItem,
} from "@/data/areas";
import { getReviewsForArea } from "@/data/reviews";
import { SITE, getMessageLink, getPhoneHref } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";

export function AreaPageTemplate({ area }: { area: AreaItem }) {
  const messageLink = getMessageLink();
  const phoneHref = getPhoneHref();
  const priceLabel = formatAreaPrice(area);
  const areaReviews = getReviewsForArea(area.slug);
  const homepageFaqs = SITE.faqs.tabs[0].items.slice(0, 3);
  const otherAreas = AREAS.filter((item) => item.slug !== area.slug).slice(
    0,
    3
  );

  return (
    <>
      {/* 1. Hero (stone) */}
      <section className="bg-stone py-12 sm:py-16 lg:py-20 text-olive overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            href="/#areas"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-moss hover:text-olive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            All areas
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-moss">
                {area.group}
              </p>
              <h1 className="mt-3 font-display text-5xl sm:text-6xl lg:text-[74px] leading-[0.96] text-olive">
                {area.name}
              </h1>
              <p className="mt-4 max-w-xl text-lg sm:text-xl leading-relaxed text-olive/85">
                {area.cardLine}
              </p>

              <p className="mt-6 text-base font-semibold text-olive">
                {priceLabel}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={messageLink.href}
                  target={messageLink.target}
                  rel={messageLink.rel}
                  className="inline-flex items-center justify-center rounded-full bg-leather px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                >
                  Message Beckie
                </a>
                <a
                  href={phoneHref}
                  className="inline-flex items-center justify-center rounded-full border border-olive/35 bg-transparent px-7 py-3.5 text-sm font-semibold text-olive transition-colors hover:bg-olive hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                >
                  Call Beckie
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:-mr-10 xl:-mr-16">
              <div className="mx-auto w-full max-w-[420px] lg:ml-auto lg:max-w-[440px]">
                <SiteImage
                  filename={`${area.slug}.jpg`}
                  fallbackFilename="clinic-room.jpg"
                  alt={`${area.name} laser hair removal at Laser Lounge in Denton, Manchester`}
                  aspectClass="aspect-[4/5]"
                  roundedClass="rounded-none"
                  sizes="(max-width: 1024px) 100vw, 440px"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About this area (white) */}
      <section className="bg-white py-16 sm:py-24 text-olive">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-olive">
              About this area
            </h2>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed text-olive/90">
              {area.about}
            </p>
            <p className="mt-5 border-l-2 border-moss pl-5 text-base leading-relaxed text-olive/80">
              {AREA_PAGE_COPY.tattoosAndMoles}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. Prepare, Not for you if, Risks (stone) */}
      <section className="bg-stone py-16 sm:py-24 text-olive">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="divide-y divide-olive/20 border-y border-olive/20">
              <div className="py-8 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-8">
                <h2 className="sm:col-span-4 font-display text-3xl text-olive">
                  How to prepare
                </h2>
                <p className="sm:col-span-8 text-base sm:text-lg leading-relaxed text-olive/85">
                  {AREA_PAGE_COPY.prepare}
                </p>
              </div>

              <div className="py-8 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-8">
                <h2 className="sm:col-span-4 font-display text-3xl text-olive">
                  It might not be for you if
                </h2>
                <p className="sm:col-span-8 text-base sm:text-lg leading-relaxed text-olive/85">
                  {AREA_PAGE_COPY.notForYouIf}
                </p>
              </div>

              <div className="py-8 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-8">
                <h2 className="sm:col-span-4 font-display text-3xl text-olive">
                  Know the risks
                </h2>
                <p className="sm:col-span-8 text-base sm:text-lg leading-relaxed text-olive/85">
                  {AREA_PAGE_COPY.risks}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Reviews for this area (white) */}
      <section className="bg-white py-16 sm:py-24 text-olive">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-moss">
              Reviews
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-olive">
              What clients say
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {areaReviews.map((review) => (
                <article
                  key={review.author}
                  className="flex flex-col justify-between border-t border-olive/25 pt-6"
                >
                  <p className="font-display text-2xl leading-snug text-olive">
                    “{review.text}”
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-olive/15 pt-4 text-sm text-olive/80">
                    <span className="font-medium">{review.author}</span>
                    <span className="text-xs uppercase tracking-[0.14em] text-moss">
                      {review.source}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. 3 FAQs from homepage (stone) */}
      <section className="bg-stone py-16 sm:py-24 text-olive">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-olive">
              Common questions
            </h2>
            <dl className="mt-8 divide-y divide-olive/20 border-y border-olive/20">
              {homepageFaqs.map((faq) => (
                <div key={faq.question} className="py-6">
                  <dt className="font-display text-2xl text-olive">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-base leading-relaxed text-olive/85">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 6. 3 other areas (white) */}
      <section className="bg-white py-16 sm:py-24 text-olive">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-olive">
              Other areas
            </h2>
            <ul className="mt-8 divide-y divide-olive/20 border-y border-olive/20">
              {otherAreas.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/areas/${other.slug}`}
                    className="group flex items-center justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                  >
                    <div>
                      <span className="font-display text-3xl text-olive transition-colors group-hover:text-leather">
                        {other.name}
                      </span>
                      <span className="mt-1 block text-sm text-olive/75">
                        {other.cardLine}
                      </span>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-olive/60 transition-transform group-hover:translate-x-1 group-hover:text-leather"
                      strokeWidth={1.75}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 7. Final CTA */}
      <FinalCta />
    </>
  );
}
