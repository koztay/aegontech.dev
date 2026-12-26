import type { PortfolioItem } from "@/lib/types";
import { PortfolioRow } from "./PortfolioRow";

export function PortfolioIndex({ items }: { items: PortfolioItem[] }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-8xl px-6 sm:px-8 lg:px-16">
        <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h1 className="text-display font-semibold text-foreground">Portfolio</h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Every product we&apos;ve designed, built, and shipped — SaaS
            platforms and mobile apps, in the wild and in use.
          </p>
        </header>
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {items.map((item) => (
            <li key={item.id}>
              <PortfolioRow item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
