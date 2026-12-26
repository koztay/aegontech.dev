import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { buildPageMeta, buildCreativeWorkSchema, buildBreadcrumbSchema } from "@/lib/seo/meta";
import { getAllPortfolioItems, getPortfolioItemBySlug } from "@/lib/data/portfolio";
import { nextItem, platformsOf } from "@/lib/portfolio";
import { PortfolioRow } from "@/components/portfolio";
import { StartProject } from "@/components/shell/StartProject";
import { JsonLd } from "@/components/seo/JsonLd";
import { PublicShell } from "@/components/shell/PublicShell";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aegontech.dev";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPortfolioItemBySlug(slug);

  return buildPageMeta({
    title: item ? `${item.title} - Aegontech.dev` : "Portfolio item",
    description: item?.description ?? "Recent work showcase",
    url: `${SITE_URL}/portfolio/${slug}`,
    image: item?.screenshot,
    type: "article",
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getPortfolioItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const platforms = platformsOf(item).join(", ");
  const next = nextItem(await getAllPortfolioItems(), item);

  const creativeWorkSchema = buildCreativeWorkSchema({
    name: item.title,
    description: item.description || "",
    url: `${SITE_URL}/portfolio/${slug}`,
    image: item.screenshot,
    keywords: [item.type === "saas" ? "SaaS" : "Mobile App"],
    applicationCategory: item.type === "saas" ? "BusinessApplication" : "MobileApplication",
    operatingSystem: platforms || "Web",
  });

  const breadcrumbSchema = buildBreadcrumbSchema({
    items: [
      { name: "Home", url: SITE_URL },
      { name: "Portfolio", url: `${SITE_URL}/portfolio` },
      { name: item.title, url: `${SITE_URL}/portfolio/${slug}` },
    ],
  });

  const links = [
    item.links.website && { label: "Visit site", href: item.links.website },
    item.links.appStore && { label: "App Store", href: item.links.appStore },
    item.links.playStore && { label: "Play Store", href: item.links.playStore },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <PublicShell currentPath="/portfolio">
      <JsonLd schema={creativeWorkSchema} />
      <JsonLd schema={breadcrumbSchema} />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          <Link
            href="/portfolio"
            className="inline-flex h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </Link>

          <header className="mt-6">
            <h1 className="text-balance text-display font-semibold text-foreground">
              {item.title}
            </h1>
            {item.description ? (
              <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            ) : null}
            {platforms ? (
              <p className="mt-5 text-base font-medium text-foreground">
                Available on {platforms}
              </p>
            ) : null}
            {links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-quiet"
                  >
                    {l.label} <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </header>

          {item.screenshot ? (
            <div className="panel mt-12 overflow-hidden rounded-md">
              <Image
                src={item.screenshot}
                alt={`${item.title} screenshot`}
                width={1920}
                height={1200}
                className="h-auto w-full"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
                quality={90}
                priority
              />
            </div>
          ) : null}

          {next ? (
            <section className="mt-16">
              <h2 className="text-xl font-semibold text-foreground">Next product</h2>
              <div className="mt-4 border-y border-border">
                <PortfolioRow item={next} heading="h3" />
              </div>
            </section>
          ) : null}
        </div>
      </article>
      <StartProject />
    </PublicShell>
  );
}
