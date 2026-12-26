import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PortfolioItem } from "@/lib/types";
import { platformsOf, portfolioHref, summaryOf } from "@/lib/portfolio";

/** One product as a compact line; the whole line opens its page. */
export function PortfolioRow({
  item,
  heading: Heading = "h2",
}: {
  item: PortfolioItem;
  heading?: "h2" | "h3";
}) {
  const platforms = platformsOf(item).join(", ");

  return (
    <Link
      href={portfolioHref(item)}
      className="group grid grid-cols-[6rem_1fr] items-center gap-x-5 py-5 sm:grid-cols-[10rem_1fr_auto] sm:gap-x-8 lg:grid-cols-[10rem_1fr_11rem_auto]"
    >
      <div className="panel relative aspect-[16/10] overflow-hidden rounded-sm transition-colors duration-300 group-hover:border-signal">
        <Image
          src={item.screenshot}
          alt=""
          fill
          sizes="(max-width: 640px) 96px, 160px"
          quality={85}
          className="object-cover object-top"
        />
      </div>
      <div className="min-w-0">
        <Heading className="text-lg font-semibold text-foreground transition-colors group-hover:text-signal sm:text-2xl">
          {item.title}
        </Heading>
        <p className="mt-1.5 hidden max-w-[70ch] text-base leading-relaxed text-muted-foreground sm:block">
          {summaryOf(item.description)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground lg:hidden">{platforms}</p>
      </div>
      <p className="hidden text-sm font-medium text-foreground lg:block">{platforms}</p>
      <ArrowRight
        aria-hidden
        className="hidden h-5 w-5 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-signal sm:block"
      />
    </Link>
  );
}
