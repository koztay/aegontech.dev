import { getDb, unwrap, reviveRows, fetchAll } from "@/lib/db/supabase";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  publishedAt: string;
  status?: "draft" | "published";
};

const SAMPLE_POST: BlogPost = {
  id: "sample-post",
  slug: "sample-post",
  title: "Shipping Fast With Clarity",
  excerpt: "How we keep mobile and SaaS launches on-track with small, high-leverage teams.",
  content: `Momentum beats perfection. We ship in tight cycles, validate with users early, and keep the release train moving. This sample post demonstrates the blog layout, inline media, and SEO/schema wiring.

We also keep observability close to the work: every ingestion run is logged, rate limited, and auditable. Images are stored with checksums and alt text to keep accessibility front-and-center.`,
  featuredImage: "/assets/placeholder.svg",
  publishedAt: "2024-01-01T00:00:00.000Z",
  status: "published",
};

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const rows = reviveRows<any>(
      unwrap(
        await getDb()
          .from("blog_posts")
          .select("*")
          .eq("slug", slug)
          .eq("status", "published")
          .limit(1)
      )
    );

    if (rows.length > 0) {
      const row = rows[0];
      return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        content: row.content,
        featuredImage: row.featured_image,
        publishedAt: row.published_at,
        status: row.status,
      };
    }
  } catch (err) {
    console.warn("Blog fetch failed, falling back when possible", err);
  }

  if (slug === SAMPLE_POST.slug) return SAMPLE_POST;
  return null;
}

export async function getBlogIndex(): Promise<BlogPost[]> {
  try {
    const rows = reviveRows<any>(
      unwrap(
        await getDb()
          .from("blog_posts")
          .select("*")
          .eq("status", "published")
          .order("published_at", { ascending: false })
          .limit(50)
      )
    );

    if (rows.length > 0) {
      return rows.map((row) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        content: row.content,
        featuredImage: row.featured_image,
        publishedAt: row.published_at,
        status: row.status,
      }));
    }
  } catch (err) {
    console.warn("Blog index fetch failed, using fallback", err);
  }

  return [SAMPLE_POST];
}

const BLOG_PAGE_SIZE = 6;

/** One page of published posts, newest first. */
export async function getBlogPage(
  page: number
): Promise<{ posts: BlogPost[]; page: number; totalPages: number }> {
  const db = getDb();
  const countRes = await db
    .from("blog_posts")
    .select("id", { count: "exact", head: true })
    .eq("status", "published");
  if (countRes.error) throw new Error(countRes.error.message);
  const totalPages = Math.max(1, Math.ceil((countRes.count ?? 0) / BLOG_PAGE_SIZE));
  if (page > totalPages) return { posts: [], page, totalPages };

  const from = (page - 1) * BLOG_PAGE_SIZE;
  const rows = reviveRows<any>(
    unwrap(
      await db
        .from("blog_posts")
        .select("id, slug, title, excerpt, featured_image, published_at, status")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .order("id")
        .range(from, from + BLOG_PAGE_SIZE - 1)
    )
  );

  return {
    posts: rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      content: "",
      featuredImage: row.featured_image,
      publishedAt: new Date(row.published_at).toISOString(),
      status: row.status,
    })),
    page,
    totalPages,
  };
}

export async function getAllBlogSlugs(): Promise<{ slug: string; publishedAt: string }[]> {
  try {
    const rows = reviveRows<any>(
      await fetchAll((from, to) =>
        getDb()
          .from("blog_posts")
          .select("slug, published_at")
          .eq("status", "published")
          .order("published_at", { ascending: false })
          .order("id")
          .range(from, to)
      )
    );

    if (rows.length > 0) {
      return rows.map((row) => ({
        slug: row.slug,
        publishedAt: row.published_at,
      }));
    }
  } catch (err) {
    console.warn("Blog slugs fetch failed", err);
  }
  return [];
}

export function blogUrl(slug: string) {
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aegontech.dev";
  return `${SITE_URL}/blog/${slug}`;
}
