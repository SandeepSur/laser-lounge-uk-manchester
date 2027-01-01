export interface OpeningHourEntry {
  day: string;
  shortDay: string;
  schemaDay: string;
  openHour: number;
  closeHour: number;
  label: string;
  opens: string;
  closes: string;
}

export const SITE = {
  name: "Laser Lounge",
  legalName: "Laser Lounge",
  tagline:
    "Home-based laser hair removal with Beckie in Denton, Manchester.",
  address: "Balmoral Drive, Denton, Manchester M34 2JX",
  streetAddress: "Balmoral Drive",
  town: "Denton",
  city: "Manchester",
  postalCode: "M34 2JX",
  directionsNote: "Beckie sends full directions when you book.",
  phone: "07581 444634",
  phoneHref: "tel:+447581444634",
  smsHref: "sms:+447581444634",
  bookingUrl: "",
  whatsapp: "",
  instagram: "",
  googleReviewsUrl: "",
  openingHours: [
    {
      day: "Monday",
      shortDay: "Mon",
      schemaDay: "Monday",
      openHour: 9,
      closeHour: 21,
      label: "9am–9pm",
      opens: "09:00",
      closes: "21:00",
    },
    {
      day: "Tuesday",
      shortDay: "Tue",
      schemaDay: "Tuesday",
      openHour: 9,
      closeHour: 21,
      label: "9am–9pm",
      opens: "09:00",
      closes: "21:00",
    },
    {
      day: "Wednesday",
      shortDay: "Wed",
      schemaDay: "Wednesday",
      openHour: 19,
      closeHour: 21,
      label: "7pm–9pm",
      opens: "19:00",
      closes: "21:00",
    },
    {
      day: "Thursday",
      shortDay: "Thu",
      schemaDay: "Thursday",
      openHour: 19,
      closeHour: 21,
      label: "7pm–9pm",
      opens: "19:00",
      closes: "21:00",
    },
    {
      day: "Friday",
      shortDay: "Fri",
      schemaDay: "Friday",
      openHour: 19,
      closeHour: 21,
      label: "7pm–9pm",
      opens: "19:00",
      closes: "21:00",
    },
    {
      day: "Saturday",
      shortDay: "Sat",
      schemaDay: "Saturday",
      openHour: 9,
      closeHour: 21,
      label: "9am–9pm",
      opens: "09:00",
      closes: "21:00",
    },
    {
      day: "Sunday",
      shortDay: "Sun",
      schemaDay: "Sunday",
      openHour: 10,
      closeHour: 21,
      label: "10am–9pm",
      opens: "10:00",
      closes: "21:00",
    },
  ] as OpeningHourEntry[],
  ratings: {
    google: {
      score: "5.0",
      count: "62",
      label: "5.0★ from 62 Google reviews",
      plainLabel: "5.0 from 62 Google reviews.",
    },
  },
  nav: [
    { label: "Areas", href: "/#areas" },
    { label: "How it works", href: "/#how" },
    { label: "Meet Beckie", href: "/#owner" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    eyebrow: "Laser hair removal in Denton, Manchester",
    h1Line1: "Shaved yesterday.",
    h1Line2: "Stubble today.",
    sub: "There's another way to deal with it. Laser hair removal with Beckie, in a calm home clinic that's open until 9pm, seven days a week.",
    primaryCta: "Message Beckie",
    secondaryCta: "See the areas",
    secondaryHref: "/#areas",
  },
  calculator: {
    heading: "How long do you spend shaving?",
    minutesLabel: "Minutes each time",
    minutesMin: 2,
    minutesMax: 40,
    minutesDefault: 10,
    timesLabel: "Times a week",
    timesMin: 1,
    timesMax: 7,
    timesDefault: 3,
    subLine: "Not counting the razors.",
    cta: "Talk to Beckie about it",
    disclaimer:
      "This only adds up your shaving time. It isn't a promise about your results.",
  },
  gemmaStory: {
    quote:
      "No more rough skin from shaving, dark hairs or ingrown hairs, which has made such a difference!",
    credit: "Gemma L., Google review, after 3 sessions on underarms and bikini.",
    disclaimer: "Individual results vary.",
  },
  openLate: {
    defaultHeading: "Open until 9pm. Every single day.",
    fallbackHeading: "Evenings and weekends, too.",
    text: "Appointments that fit around work, school runs and everything else.",
  },
  owner: {
    eyebrow: "Your laser technician",
    heading: "Laser with Beckie. Chat included.",
    paragraphs: [
      "Beckie runs Laser Lounge from her own home clinic in Denton. You deal with her from the first message to the last session.",
      "Clients say she's professional, explains things properly and puts them at ease. A few say they look forward to the catch-up as much as the laser.",
    ],
    quote:
      "She's just as good for a chinwag as she is at laser hair removal!",
    quoteAuthor: "Rebecca F., Google review",
    primaryCta: "Message Beckie",
    secondaryCta: "Call Beckie",
  },
  howItWorks: {
    heading: "Why it takes more than one visit.",
    text: "Laser targets the colour in a hair while it's growing. Your hairs don't all grow at the same time, so you come back for the next ones.",
    steps: [
      {
        title: "Chat",
        description:
          "Tell Beckie which areas bother you, plus any medicines, skin conditions or allergies.",
      },
      {
        title: "Patch test",
        description:
          "A small area is tested first to see how your skin reacts.",
      },
      {
        title: "Sessions",
        description:
          "Appointments are usually weeks apart, so more hairs are caught as they grow.",
      },
      {
        title: "Aftercare",
        description: "Beckie explains how to look after your skin at home.",
      },
    ],
  },
  isItForYou: {
    heading: "Two honest things to know first.",
    points: [
      "Hair colour matters. Laser works best on dark hair. White, grey, red and very blonde hair often doesn't respond well.",
      "It reduces hair. It doesn't promise to remove every hair forever. Some people need top-ups.",
    ],
    closing: "Not sure? Ask before you spend anything.",
  },
  faqs: {
    heading: "Go on, ask.",
    tabs: [
      {
        id: "before-you-book",
        label: "Before you book",
        items: [
          {
            question: "How much does it cost?",
            answer:
              "It depends on the areas. Message Beckie and she'll give you a price.",
          },
          {
            question: "How many sessions will I need?",
            answer:
              "It varies with your hair, skin and the area. Beckie will talk you through what to expect.",
          },
          {
            question: "Does it hurt?",
            answer:
              "People describe it differently. Tell Beckie how it feels and she can pause at any time.",
          },
          {
            question: "Does it work on every skin tone?",
            answer:
              "The right settings depend on your skin and hair, which is one reason a patch test matters. Ask Beckie about yours.",
          },
          {
            question: "Where is the clinic?",
            answer:
              "It's Beckie's home clinic on Balmoral Drive in Denton. She'll send directions when you book.",
          },
        ],
      },
      {
        id: "preparing",
        label: "Preparing",
        items: [
          {
            question: "Should I shave first?",
            answer: "Usually yes, a day or so before. Beckie will confirm.",
          },
          {
            question: "Can I wax or pluck?",
            answer:
              "No. Laser needs the hair root, so stop waxing, plucking and threading in the weeks before. Shaving is fine.",
          },
          {
            question: "Can I come with a tan?",
            answer:
              "Please don't. Avoid sun, sunbeds and fake tan before treatment, and tell Beckie if you have any colour.",
          },
        ],
      },
      {
        id: "afterwards",
        label: "Afterwards",
        items: [
          {
            question: "What will my skin look like?",
            answer:
              "Redness and slight swelling around the hairs are common and usually settle quickly.",
          },
          {
            question: "When does the hair fall out?",
            answer:
              "Treated hairs usually shed over the following days or weeks.",
          },
          {
            question: "What should I avoid?",
            answer:
              "Heat, sun and rubbing the area for the first day or two. Use a high-factor sunscreen on any skin that sees daylight.",
          },
        ],
      },
    ],
  },
  finalCta: {
    heading: "Put the razor down. Pick up your phone.",
    primaryCta: "Message Beckie",
    secondaryCta: "Call Beckie",
  },
  footer: {
    note: "Individual results vary.",
  },
} as const;

export function getPhoneHref(): string {
  return SITE.phoneHref;
}

export function getMessageLink(): {
  href: string;
  target?: "_blank";
  rel?: "noopener noreferrer";
} {
  const whatsapp = SITE.whatsapp.trim();
  if (whatsapp) {
    const digits = whatsapp.replace(/[^\d]/g, "");
    return {
      href: `https://wa.me/${digits}`,
      target: "_blank",
      rel: "noopener noreferrer",
    };
  }
  return {
    href: SITE.smsHref,
  };
}

export function getOpenLateHeading(): string {
  const allCloseAtNine = SITE.openingHours.every(
    (entry) => entry.closeHour === 21
  );
  return allCloseAtNine
    ? SITE.openLate.defaultHeading
    : SITE.openLate.fallbackHeading;
}

export function getHoursSummaryLines(): string {
  return SITE.openingHours.map((h) => `${h.day} ${h.label}`).join(" · ");
}

export function getMapUrls(): {
  embedUrl: string;
  directionsUrl: string;
} {
  const query = encodeURIComponent(
    "Balmoral Drive, Denton, Manchester M34 2JX"
  );
  return {
    embedUrl: `https://www.google.com/maps?q=${query}&output=embed`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${query}`,
  };
}

export function getClinicSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: SITE.legalName,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.streetAddress,
      addressLocality: `${SITE.town}, ${SITE.city}`,
      postalCode: SITE.postalCode,
      addressCountry: "GB",
    },
    openingHoursSpecification: SITE.openingHours.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${entry.schemaDay}`,
      opens: entry.opens,
      closes: entry.closes,
    })),
  };
}
