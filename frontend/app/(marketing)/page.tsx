import {
  HeroSection,
  SelectedWork,
  Practice,
  Method,
  ContactSection,
} from "@/components/landing";
import { PublicShell } from "@/components/shell/PublicShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContactInfo } from "@/lib/data/static";
import { pickFeatured } from "@/lib/portfolio";
import { buildPageMeta, buildWebsiteSchema } from "@/lib/seo/meta";
import type { Metadata } from "next";
import { getServices } from "@/lib/data/landing";
import { getAllPortfolioItems } from "@/lib/data/portfolio";

export const revalidate = 60;

export const metadata: Metadata = buildPageMeta({
  title: "Aegontech.dev — Software Product Studio",
  description:
    "A software product studio. We design, engineer, and ship SaaS platforms and mobile apps end to end — from the first sketch to the App Store.",
  url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://aegontech.dev"}/`,
  type: "website",
});

export default async function MarketingPage() {
  const services = await getServices();
  const portfolioItems = await getAllPortfolioItems();

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aegontech.dev";

  const contactInfo = getContactInfo();

  const websiteSchema = buildWebsiteSchema({
    name: "Aegontech.dev",
    description:
      "A software product studio designing and shipping SaaS platforms and mobile apps.",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/aegontech-logo.png`,
  });


  return (
    <PublicShell currentPath="/">
      <JsonLd schema={websiteSchema} />
      <HeroSection />
      <SelectedWork
        items={pickFeatured(portfolioItems)}
        total={portfolioItems.length}
      />
      <Practice services={services} items={portfolioItems} />
      <Method />
      <ContactSection contactInfo={contactInfo} />
    </PublicShell>
  );
}
