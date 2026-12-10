import { ReactNode } from "react";
import { PublicShell } from "@/components/shell/PublicShell";

const navigationItems = [
  { label: "Work", href: "/#work" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export type LegalSection = { heading: string; body: ReactNode };

/** Plain document page for an app's privacy policy, terms or support text. */
export function LegalPage({
  product,
  title,
  updated,
  intro,
  sections,
}: {
  product: string;
  title: string;
  /** Date the text last changed, e.g. "December 10, 2026". */
  updated?: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <PublicShell navigationItems={navigationItems} currentPath="">
      <article className="mx-auto max-w-3xl px-6 pb-24 pt-32 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{product}</p>
        <h1 className="mt-5 text-display-sm font-semibold leading-tight text-foreground">{title}</h1>
        {updated ? <p className="mt-4 text-sm text-muted-foreground">Last updated: {updated}</p> : null}
        <div className="mt-8 text-[1.0625rem] leading-relaxed text-muted-foreground [&_a]:text-signal [&_a]:underline [&_a]:underline-offset-4 [&_li]:leading-relaxed [&_p]:my-5 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:my-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {intro}
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-4 mt-12 font-display text-2xl font-semibold text-foreground">{section.heading}</h2>
              {section.body}
            </section>
          ))}
        </div>
      </article>
    </PublicShell>
  );
}
