import Link from "next/link";
import type { PortfolioItem, Service } from "@/lib/types";
import { portfolioHref } from "@/lib/portfolio";
import { slugify } from "@/lib/slug";

/** Shipped products that back a service up, keyed by the service's icon. */
const PROOF: Record<string, string[]> = {
  smartphone: ["remotic-tv-remote", "maximus-iptv-player"],
  cloud: ["cevre-temiz"],
  brain: ["mimicall"],
};

export function Practice({
  services,
  items,
}: {
  services: Service[];
  items: PortfolioItem[];
}) {
  if (!services.length) return null;

  return (
    <section id="practice" className="scroll-mt-16 border-t border-border py-20 sm:py-24">
      <div className="mx-auto grid max-w-8xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-16">
        <div className="lg:col-span-4">
          <h2 className="max-w-md text-balance text-section font-semibold text-foreground">
            Everything a product needs, under one roof.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            One studio owns the whole stack, so strategy, design, and
            engineering stay in one conversation instead of three handoffs.
          </p>
        </div>

        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
          {services.map((service) => {
            const proof = items.filter((item) =>
              PROOF[service.icon]?.includes(slugify(item.title))
            );
            return (
              <div key={service.id}>
                <dt className="font-display text-xl font-semibold text-foreground">
                  {service.title}
                </dt>
                <dd className="mt-2 max-w-[46ch] text-base leading-relaxed text-muted-foreground">
                  {service.description}
                  {proof.length > 0 ? (
                    <span className="mt-1 flex flex-wrap gap-x-5">
                      {proof.map((item) => (
                        <Link
                          key={item.id}
                          href={portfolioHref(item)}
                          className="text-link py-3 text-sm"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </span>
                  ) : null}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
