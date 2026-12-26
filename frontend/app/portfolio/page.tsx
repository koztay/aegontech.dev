import { PortfolioIndex } from "@/components/portfolio";
import { PublicShell } from "@/components/shell/PublicShell";
import { StartProject } from "@/components/shell/StartProject";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMeta, buildWebsiteSchema, buildBreadcrumbSchema } from "@/lib/seo/meta";
import type { Metadata } from "next";
import { getAllPortfolioItems } from "@/lib/data/portfolio";

export const revalidate = 60;

export const metadata: Metadata = buildPageMeta({
  title: "Portfolio - Aegontech.dev",
  description: "The SaaS platforms and mobile apps Aegontech has designed, built, and shipped",
  url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://aegontech.dev'}/portfolio`,
  type: "website",
});

export default async function PortfolioPage() {
  const portfolioItems = await getAllPortfolioItems();

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aegontech.dev";

  // Build WebSite schema
  const websiteSchema = buildWebsiteSchema({
    name: "Aegontech.dev",
    description: "The SaaS platforms and mobile apps Aegontech has designed, built, and shipped",
    url: SITE_URL
  });

  // Build BreadcrumbList schema
  const breadcrumbSchema = buildBreadcrumbSchema({
    items: [
      { name: "Home", url: SITE_URL },
      { name: "Portfolio", url: `${SITE_URL}/portfolio` }
    ]
  });


  return (
    <PublicShell
      currentPath="/portfolio"
    >
      <JsonLd schema={websiteSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <PortfolioIndex items={portfolioItems} />
      <StartProject />
    </PublicShell>
  );
}
