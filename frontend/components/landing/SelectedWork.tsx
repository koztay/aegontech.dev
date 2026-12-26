import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PortfolioItem } from "@/lib/types";
import { platformsOf, portfolioHref, summaryOf } from "@/lib/portfolio";

function Shot({ item, sizes }: { item: PortfolioItem; sizes: string }) {
  return (
    <div className="panel relative aspect-[16/10] overflow-hidden rounded-md transition-colors duration-300 group-hover:border-signal">
      <Image
        src={item.screenshot}
        alt=""
        fill
        sizes={sizes}
        quality={85}
        className="object-cover object-top"
      />
    </div>
  );
}

function Caption({ item, lead = false }: { item: PortfolioItem; lead?: boolean }) {
  return (
    <div>
      <h3
        className={`font-semibold text-foreground transition-colors group-hover:text-signal ${
          lead ? "text-section" : "text-2xl"
        }`}
      >
        {item.title}
      </h3>
      <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
        {summaryOf(item.description)}
      </p>
      <p className="mt-4 text-sm font-medium text-foreground">
        {platformsOf(item).join(", ")}
      </p>
    </div>
  );
}

/** Three curated products. The rest live on /portfolio, so this never grows. */
export function SelectedWork({
  items,
  total,
}: {
  items: PortfolioItem[];
  total: number;
}) {
  const [lead, ...others] = items;
  if (!lead) return null;

  return (
    <section id="work" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-8xl px-6 sm:px-8 lg:px-16">
        <h2 className="max-w-2xl text-balance text-section font-semibold text-foreground">
          Products we designed, built, and put into the world.
        </h2>

        <Link
          href={portfolioHref(lead)}
          className="group mt-12 grid items-center gap-6 rounded-md md:grid-cols-12 md:gap-10"
        >
          <div className="md:col-span-8">
            <Shot item={lead} sizes="(max-width: 768px) 100vw, 64vw" />
          </div>
          <div className="md:col-span-4">
            <Caption item={lead} lead />
          </div>
        </Link>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
          {others.map((item) => (
            <Link
              key={item.id}
              href={portfolioHref(item)}
              className="group block space-y-6 rounded-md"
            >
              <Shot item={item} sizes="(max-width: 768px) 100vw, 46vw" />
              <Caption item={item} />
            </Link>
          ))}
        </div>

        {total > items.length ? (
          <Link href="/portfolio" className="btn-quiet group mt-14">
            See all {total} products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        ) : null}
      </div>
    </section>
  );
}
