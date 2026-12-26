import type { BlogDetailProps } from "@/lib/types";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { normalizePostContent } from "@/lib/post-content";
import Link from "next/link";
import Image from "next/image";

function isOwnStorage(src: string | undefined): boolean {
  try {
    return (
      new URL(src ?? "").host === new URL(process.env.SUPABASE_URL ?? "").host
    );
  } catch {
    return false;
  }
}

export function BlogDetail({ post }: BlogDetailProps) {
  const publishedDate = new Date(post.publishedAt);
  const isoDate = publishedDate.toISOString();
  const formattedDate = publishedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>

        {/* Meta + title */}
        <header className="mt-6">
          <time
            dateTime={isoDate}
            className="text-sm text-muted-foreground"
          >
            {formattedDate}
          </time>
          <h1 className="mt-4 text-balance text-section font-semibold leading-tight text-foreground">
            {post.title}
          </h1>
        </header>

        {/* Featured image */}
        <div className="panel relative mt-10 aspect-[16/9] overflow-hidden rounded-md bg-surface-2">
          <Image
            src={post.featuredImage}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            quality={90}
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="mt-12 max-w-[68ch] break-words">
          <ReactMarkdown
            rehypePlugins={[rehypeRaw, rehypeSanitize]}
            components={{
              h2: ({ node, ...props }) => (
                <h2
                  className="mb-4 mt-12 font-display text-2xl font-semibold text-foreground"
                  {...props}
                />
              ),
              h3: ({ node, ...props }) => (
                <h3
                  className="mb-3 mt-8 font-display text-xl font-semibold text-foreground"
                  {...props}
                />
              ),
              p: ({ node, ...props }) => (
                <p className="my-5 text-[1.0625rem] leading-relaxed text-muted-foreground" {...props} />
              ),
              strong: ({ node, ...props }) => (
                <strong className="font-semibold text-foreground" {...props} />
              ),
              a: ({ node, ...props }) => (
                <a className="text-link" {...props} />
              ),
              ul: ({ node, ...props }) => (
                <ul className="my-5 list-disc space-y-2 pl-5 text-muted-foreground marker:text-signal" {...props} />
              ),
              ol: ({ node, ...props }) => (
                <ol className="my-5 list-decimal space-y-2 pl-5 text-muted-foreground marker:text-signal" {...props} />
              ),
              li: ({ node, ...props }) => (
                <li className="leading-relaxed text-muted-foreground" {...props} />
              ),
              blockquote: ({ node, ...props }) => (
                <blockquote
                  className="my-6 border-l-2 border-signal pl-5 font-display text-lg italic text-foreground"
                  {...props}
                />
              ),
              code: ({ node, ...props }) => (
                <code className="font-mono text-[0.9em] text-foreground" {...props} />
              ),
              pre: ({ node, ...props }) => (
                <pre
                  className="my-6 overflow-x-auto rounded-md border border-border bg-surface-2 p-4 text-sm"
                  {...props}
                />
              ),
              img: ({ node, ...props }) => {
                const src = props.src as string;
                const alt = props.alt || "";
                const className = "my-8 h-auto w-full rounded-md border border-border";
                // Only our own storage is allowed through the image optimizer
                if (!src?.startsWith("/") && !isOwnStorage(src)) {
                  return <img src={src} alt={alt} className={className} loading="lazy" />;
                }
                return (
                  <Image
                    src={src}
                    alt={alt}
                    width={1024}
                    height={1024}
                    className={className}
                    sizes="(max-width: 768px) 100vw, 640px"
                  />
                );
              },
            }}
          >
            {normalizePostContent(post.content)}
          </ReactMarkdown>
        </div>
      </div>
    </article>
  );
}
