import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Closing call to action for pages that do not carry the contact form. */
export function StartProject() {
  return (
    <section className="border-t border-border bg-surface-2/40">
      <div className="mx-auto flex max-w-8xl flex-col items-start justify-between gap-6 px-6 py-14 sm:flex-row sm:items-center sm:px-8 lg:px-16">
        <h2 className="text-balance text-section font-semibold text-foreground">
          Have something worth building?
        </h2>
        <Link href="/#contact" className="btn-signal group shrink-0">
          Start a project
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
