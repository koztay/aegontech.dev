"use client";

import { Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

interface PublicShellProps {
  children: React.ReactNode;
  currentPath?: string;
}

const NAV = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
];

/* Brand mark tinted with the signal gold via CSS mask, so it tracks the theme
   accent automatically (deeper gold on light, brighter on dark). Kept inline so
   the mask url() resolves at runtime rather than through the CSS bundler. */
const logoMarkStyle: React.CSSProperties = {
  backgroundColor: "hsl(var(--signal))",
  WebkitMaskImage: "url(/assets/aegontech-mark.png)",
  maskImage: "url(/assets/aegontech-mark.png)",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
  WebkitMaskSize: "contain",
  maskSize: "contain",
};

export function PublicShell({ children, currentPath = "/" }: PublicShellProps) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const shouldBeDark = savedTheme !== "light";
    setIsDarkMode(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleDarkMode = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  const themeLabel = isDarkMode ? "Switch to light theme" : "Switch to dark theme";
  const ThemeIcon = isDarkMode ? Sun : Moon;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main"
        className="btn-signal sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:inline-flex focus:px-6"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? "border-border bg-background/90 backdrop-blur-xl"
            : "border-transparent bg-background"
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-8xl items-center justify-between px-4 sm:px-8 lg:px-16"
        >
          <Link
            href="/"
            aria-label="Aegontech home"
            className="group flex h-11 min-w-11 items-center gap-2.5"
          >
            <span
              aria-hidden
              style={logoMarkStyle}
              className="h-8 w-8 transition-opacity group-hover:opacity-80"
            />
            <span className="hidden font-display text-base font-semibold tracking-tight text-foreground sm:inline">
              AEGONTECH
            </span>
          </Link>

          <div className="flex items-center sm:gap-2">
            {NAV.map((item) => {
              const active = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-11 items-center px-2 text-sm font-medium underline-offset-8 min-[360px]:px-3 transition-colors hover:text-foreground sm:px-4 ${
                    active
                      ? "text-foreground underline decoration-signal decoration-2"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            {/* On phones the theme switch lives in the footer */}
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={themeLabel}
              className="hidden h-11 w-11 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:inline-flex"
            >
              <ThemeIcon className="h-[18px] w-[18px]" />
            </button>
            <Link href="/#contact" className="btn-signal ml-1 whitespace-nowrap px-3 sm:ml-2 sm:px-5">
              Start a project
            </Link>
          </div>
        </nav>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-8xl flex-col gap-10 px-6 py-12 sm:px-8 md:flex-row md:items-start md:justify-between lg:px-16">
          <div className="max-w-sm">
            <p className="font-display text-base font-semibold tracking-tight text-foreground">
              AEGONTECH
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A software product studio. We design, build, and ship SaaS
              platforms and mobile apps.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              © {new Date().getFullYear()} Aegontech LLC
            </p>
          </div>

          <div className="-my-2 flex flex-wrap items-center gap-x-8">
            {[...NAV, { label: "Contact", href: "/#contact" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-11 items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:hidden"
            >
              <ThemeIcon className="h-4 w-4" aria-hidden />
              {themeLabel}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
