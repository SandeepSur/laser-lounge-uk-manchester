import {
  SITE,
  getMapUrls,
  getMessageLink,
  getPhoneHref,
} from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function VisitSection() {
  const { embedUrl, directionsUrl } = getMapUrls();
  const phoneHref = getPhoneHref();
  const messageLink = getMessageLink();

  return (
    <section id="contact" className="bg-stone py-20 sm:py-28 text-olive">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-moss">
              Contact
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-olive">
              Find Laser Lounge
            </h2>

            <dl className="mt-7 space-y-5 text-sm sm:text-base text-olive">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-moss">
                  Address
                </dt>
                <dd className="mt-1 font-semibold text-olive">
                  {SITE.address}
                </dd>
                <dd className="mt-1 text-sm text-olive/80">
                  {SITE.directionsNote}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-moss">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={phoneHref}
                    className="font-semibold text-olive underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                  >
                    {SITE.phone}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-moss">
                  Opening hours
                </dt>
                <dd className="mt-2">
                  <ul className="divide-y divide-olive/15 border-y border-olive/15 text-sm">
                    {SITE.openingHours.map((entry) => (
                      <li
                        key={entry.day}
                        className="flex items-center justify-between py-2"
                      >
                        <span className="font-medium text-olive">
                          {entry.day}
                        </span>
                        <span className="tabular-nums text-olive/80">
                          {entry.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={messageLink.href}
                target={messageLink.target}
                rel={messageLink.rel}
                className="inline-flex items-center justify-center rounded-full bg-leather px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
              >
                Message Beckie
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-olive/35 bg-transparent px-7 py-3.5 text-sm font-semibold text-olive transition-colors hover:bg-olive hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
              >
                Get directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col">
            <div className="min-h-[360px] lg:min-h-[480px] w-full flex-1 overflow-hidden border border-olive/15 bg-white">
              <iframe
                title={`${SITE.name} location map — ${SITE.address}`}
                src={embedUrl}
                className="h-full w-full min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
