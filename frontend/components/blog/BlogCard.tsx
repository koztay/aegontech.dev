import type { BlogCardProps } from "@/lib/types";
import Link from "next/link";
import Image from "next/image";

export function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="panel flex h-full flex-col overflow-hidden rounded-md transition-colors group-hover:border-signal">
        {/* Featured image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
          <Image
            src={post.featuredImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            quality={85}
            className="object-cover"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <time
            dateTime={post.publishedAt}
            className="text-sm text-muted-foreground"
          >
            {formattedDate}
          </time>
          <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-signal">
            {post.title}
          </h2>
          <p className="mt-2.5 flex-1 text-base leading-relaxed text-muted-foreground line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </article>
    </Link>
  );
}
