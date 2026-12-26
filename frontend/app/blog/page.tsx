import { BlogList } from "@/components/blog";
import { PublicShell } from "@/components/shell/PublicShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMeta, buildWebsiteSchema, buildBreadcrumbSchema } from "@/lib/seo/meta";
import { StartProject } from "@/components/shell/StartProject";
import { getBlogPage } from "@/lib/data/blog";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMeta({
  title: "Blog - Aegontech.dev",
  description: "Latest insights, tutorials, and updates from Aegontech",
  url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://aegontech.dev'}/blog`,
  type: "website",
});

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page: pageParam } = await searchParams;
  const requested = Number(Array.isArray(pageParam) ? pageParam[0] : pageParam ?? 1);
  if (!Number.isInteger(requested) || requested < 1) notFound();
  const { posts, page, totalPages } = await getBlogPage(requested);
  if (requested > totalPages) notFound();

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aegontech.dev";

  // Build WebSite schema
  const websiteSchema = buildWebsiteSchema({
    name: "Aegontech.dev",
    description: "Latest insights, tutorials, and updates from Aegontech",
    url: SITE_URL
  });

  // Build BreadcrumbList schema
  const breadcrumbSchema = buildBreadcrumbSchema({
    items: [
      { name: "Home", url: SITE_URL },
      { name: "Blog", url: `${SITE_URL}/blog` }
    ]
  });


  return (
    <PublicShell
      currentPath="/blog"
    >
      <JsonLd schema={websiteSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <BlogList posts={posts} page={page} totalPages={totalPages} />
      <StartProject />
    </PublicShell>
  );
}
