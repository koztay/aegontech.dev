import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroMedia } from "./HeroMedia";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(86svh-4rem)] flex-col justify-center overflow-hidden bg-background"
    >
      <div className="absolute inset-0">
        {/* Static poster: the LCP paint, and all that phones and reduced motion get */}
        <Image
          src="/assets/hero-loop-poster.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={85}
          className="scale-105 object-cover object-center"
        />
        <HeroMedia />
        {/* Legibility scrims: the text side, the bottom seam, and all of it on phones */}
        <div className="absolute inset-0 bg-background/80 md:hidden" />
        <div className="absolute inset-0 bg-gradient-to-r from-background from-30% via-background/80 via-60% to-transparent dark:from-0% dark:via-background/75 dark:via-50%" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-8xl px-6 py-20 sm:px-8 lg:px-16">
        <div className="max-w-4xl">
          <h1 className="animate-fade-up text-balance text-mega font-semibold text-foreground">
            We build software products, and{" "}
            <span className="whitespace-nowrap text-signal">ship them.</span>
          </h1>

          <p
            className="animate-fade-up mt-8 max-w-xl text-lg leading-relaxed text-foreground/80 sm:text-xl"
            style={{ animationDelay: "120ms" }}
          >
            Aegontech is a product studio. We design, engineer, and launch SaaS
            platforms and mobile apps end to end — from the first sketch to the
            App Store.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "220ms" }}
          >
            <Link href="#work" className="btn-signal group">
              See what we&apos;ve shipped
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="#contact" className="btn-quiet">
              Start a project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
