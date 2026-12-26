import { slugify } from "@/lib/slug";
import type { PortfolioItem } from "@/lib/types";

/**
 * Products shown on the landing page, in this order. The landing always shows
 * three, however many products exist; /portfolio lists all of them.
 */
export const FEATURED_SLUGS = ["maximus-iptv-player", "takvim-in", "pinle"];
const FEATURED_COUNT = 3;

/** The curated products, topped up with the newest ones if any is missing. */
export function pickFeatured(items: PortfolioItem[]): PortfolioItem[] {
  const curated = FEATURED_SLUGS.map((slug) =>
    items.find((item) => slugify(item.title) === slug)
  ).filter((item): item is PortfolioItem => Boolean(item));
  const rest = items.filter((item) => !curated.includes(item));
  return [...curated, ...rest].slice(0, FEATURED_COUNT);
}

export function portfolioHref(item: PortfolioItem): string {
  return `/portfolio/${slugify(item.title)}`;
}

/**
 * Where the product runs. A website link alone does not mean there is a web
 * app (Maximus only has a marketing site), so a mobile product counts as web
 * only when its description says so.
 */
export function platformsOf(item: PortfolioItem): string[] {
  const platforms: string[] = [];
  if (item.type === "saas" || /\bon the web\b/i.test(item.description)) {
    platforms.push("Web");
  }
  if (item.links.appStore) platforms.push("iOS");
  if (item.links.playStore) platforms.push("Android");
  return platforms;
}

/** First sentence that says something, so lists never cut text mid-sentence. */
export function summaryOf(description: string): string {
  const sentences = description.split(/(?<=[.!?])\s+(?=[A-Z])/);
  return sentences.find((s) => s.length >= 50) ?? description;
}

/** The product after this one in the list, wrapping around at the end. */
export function nextItem(
  items: PortfolioItem[],
  current: PortfolioItem
): PortfolioItem | null {
  if (items.length < 2) return null;
  const index = items.findIndex((item) => item.id === current.id);
  return items[(index + 1) % items.length];
}
