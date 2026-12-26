import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BlogPost } from "@/lib/types";
import { BlogCard } from "./BlogCard";

const pageHref = (page: number) => (page === 1 ? "/blog" : `/blog?page=${page}`);

/** First, last, and the pages around the current one; null marks a gap. */
export function pageNumbers(page: number, total: number): (number | null)[] {
  const wanted = [1, page - 1, page, page + 1, total];
  const pages = [...new Set(wanted)]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
  return pages.flatMap((n, i) => (i > 0 && n - pages[i - 1] > 1 ? [null, n] : [n]));
}

export function BlogList({
  posts,
  page,
  totalPages,
}: {
  posts: BlogPost[];
  page: number;
  totalPages: number;
}) {
  const link =
    "inline-flex h-11 min-w-11 items-center justify-center rounded-sm px-2 text-sm font-medium tabular-nums transition-colors";

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-8xl px-6 sm:px-8 lg:px-16">
        <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h1 className="text-display font-semibold text-foreground">Blog</h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Notes on building software — engineering, design, and the decisions
            behind the products we ship.
          </p>
        </header>

        {posts.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-muted-foreground">No posts yet — check back soon.</p>
        )}

        {totalPages > 1 && (
          <nav aria-label="Blog pages" className="mt-12 flex items-center justify-center gap-1">
            {page > 1 && (
              <Link
                href={pageHref(page - 1)}
                aria-label="Previous page"
                className={`${link} text-foreground hover:text-signal`}
              >
                <ChevronLeft className="h-5 w-5" />
              </Link>
            )}
            {pageNumbers(page, totalPages).map((n, i) =>
              n === null ? (
                <span key={`gap-${i}`} className="px-1 text-muted-foreground">
                  …
                </span>
              ) : (
                <Link
                  key={n}
                  href={pageHref(n)}
                  aria-label={`Page ${n}`}
                  aria-current={n === page ? "page" : undefined}
                  className={`${link} ${
                    n === page
                      ? "border border-signal text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n}
                </Link>
              )
            )}
            {page < totalPages && (
              <Link
                href={pageHref(page + 1)}
                aria-label="Next page"
                className={`${link} text-foreground hover:text-signal`}
              >
                <ChevronRight className="h-5 w-5" />
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
