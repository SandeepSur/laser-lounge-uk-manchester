export interface ReviewItem {
  author: string;
  source: "Google";
  tags: string[];
  text: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    author: "Zaynab H.",
    source: "Google",
    tags: ["arms", "legs", "underarms"],
    text: "She explained everything in a way that actually made sense and made sure I was comfortable the whole time.",
  },
  {
    author: "Sarah E.",
    source: "Google",
    tags: ["legs", "upper-lip", "stomach", "bikini", "arms", "underarms", "feet"],
    text: "I genuinely look forward to my appointments, not just for the laser but for a good catch-up too!",
  },
  {
    author: "Gemma L.",
    source: "Google",
    tags: ["upper-lip", "legs", "bikini", "arms", "underarms"],
    text: "I honestly couldn't recommend her enough and I'm so glad I chose to start my laser journey with her.",
  },
  {
    author: "Amalia P.",
    source: "Google",
    tags: ["legs"],
    text: "Rebecca is always happy to answer any questions and makes the whole experience feel personal and stress-free.",
  },
  {
    author: "Rebecca F.",
    source: "Google",
    tags: ["general"],
    text: "If you're unsure, just drop her a message and have a chat with her. You won't regret it!",
  },
];

export function getReviewsForArea(slug: string): ReviewItem[] {
  const matched = REVIEWS.filter((r) => r.tags.includes(slug));
  if (matched.length > 0) {
    return matched.slice(0, 2);
  }
  return REVIEWS.filter((r) => r.tags.includes("general")).slice(0, 2);
}
