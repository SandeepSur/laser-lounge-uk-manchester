export type AreaGroup = "Face" | "Upper body" | "Lower body";

export interface AreaItem {
  slug: string;
  name: string;
  group: AreaGroup;
  cardLine: string;
  about: string;
  priceSingle: number | null;
  priceCourse: number | null;
}

export const AREA_GROUPS: AreaGroup[] = ["Face", "Upper body", "Lower body"];

export const AREAS: AreaItem[] = [
  {
    slug: "upper-lip",
    name: "Upper Lip",
    group: "Face",
    cardLine: "A tiny area you think about a lot",
    about:
      "A small area that takes very little time. Many people start here and add more later.",
    priceSingle: null,
    priceCourse: null,
  },
  {
    slug: "underarms",
    name: "Underarms",
    group: "Upper body",
    cardLine: "For the shadow that shaving leaves",
    about:
      "A popular first area, especially if shaving leaves you with stubble, rough skin or a dark shadow.",
    priceSingle: null,
    priceCourse: null,
  },
  {
    slug: "arms",
    name: "Arms",
    group: "Upper body",
    cardLine: "Half arms or full arms",
    about:
      "Choose the lower half or the whole arm. Beckie will help you decide where to stop.",
    priceSingle: null,
    priceCourse: null,
  },
  {
    slug: "stomach",
    name: "Stomach",
    group: "Upper body",
    cardLine: "From a fine line to the full area",
    about:
      "Treat the line below the belly button or a wider area. Fine, pale hair may not respond, so ask first.",
    priceSingle: null,
    priceCourse: null,
  },
  {
    slug: "back",
    name: "Back",
    group: "Upper body",
    cardLine: "The one you can't reach yourself",
    about:
      "A larger area that's awkward to shave alone. Thicker, darker hair is usually easier for the laser to target.",
    priceSingle: null,
    priceCourse: null,
  },
  {
    slug: "bikini",
    name: "Bikini & Intimate",
    group: "Lower body",
    cardLine: "As much or as little as you like",
    about:
      "You choose how much hair to treat, and Beckie agrees it with you before starting. You can stop at any time.",
    priceSingle: null,
    priceCourse: null,
  },
  {
    slug: "legs",
    name: "Legs",
    group: "Lower body",
    cardLine: "Half legs or full legs",
    about:
      "For anyone tired of shaving the same legs every other day. Choose below the knee or the whole leg.",
    priceSingle: null,
    priceCourse: null,
  },
  {
    slug: "feet",
    name: "Feet & Toes",
    group: "Lower body",
    cardLine: "Small, quick, often forgotten",
    about:
      "An easy one to add when you're having your legs done.",
    priceSingle: null,
    priceCourse: null,
  },
];

export const AREA_PAGE_COPY = {
  prepare:
    "Shave a day or so before. Don't wax or pluck. Stay out of the sun. Come with clean skin.",
  notForYouIf:
    "your hair is white, grey, red or very blonde, you're tanned or sunburnt, you're pregnant, you take medicine that makes skin sensitive to light, or your skin is broken or infected. Ask Beckie first.",
  risks:
    "Redness and swelling are common. Blisters, burns, lighter or darker patches and scarring can happen. Call Beckie if you're worried, and get medical help for a severe reaction.",
  tattoosAndMoles:
    "Laser isn't used over tattoos, and moles need to be avoided or covered.",
} as const;

export function formatAreaPrice(area: AreaItem): string {
  if (area.priceSingle !== null && area.priceCourse !== null) {
    return `£${area.priceSingle} single · £${area.priceCourse} course`;
  }
  if (area.priceSingle !== null) {
    return `£${area.priceSingle}`;
  }
  if (area.priceCourse !== null) {
    return `£${area.priceCourse} course`;
  }
  return "Message for prices";
}
