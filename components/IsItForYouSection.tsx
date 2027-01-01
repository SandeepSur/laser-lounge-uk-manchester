import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function IsItForYouSection() {
  return (
    <section className="bg-white py-20 sm:py-28 text-olive">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-moss">
            Before you book
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.0] text-olive">
            {SITE.isItForYou.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-10 divide-y divide-olive/20 border-y border-olive/20">
            {SITE.isItForYou.points.map((point) => (
              <li
                key={point}
                className="py-6 sm:py-7 text-lg sm:text-xl leading-relaxed text-olive/90"
              >
                {point}
              </li>
            ))}
          </ul>

          <p className="mt-8 font-display text-2xl sm:text-3xl text-olive">
            {SITE.isItForYou.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
