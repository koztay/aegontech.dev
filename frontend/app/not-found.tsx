import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/shell/PublicShell";

export const metadata: Metadata = {
  title: "Page not found - Aegontech.dev",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PublicShell currentPath="">
      <section className="mx-auto max-w-8xl px-6 py-24 sm:px-8 sm:py-32 lg:px-16">
        <h1 className="max-w-3xl text-balance text-display-sm font-semibold text-foreground">
          This page does not exist.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
          The address may be mistyped, or the page has moved. Our products and
          articles are still here.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/portfolio" className="btn-signal">
            See our products
          </Link>
          <Link href="/blog" className="btn-quiet">
            Read the blog
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
