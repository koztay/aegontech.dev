"use client";

import { useState } from "react";
import type { ContactSectionProps, ContactFormData } from "@/lib/types";
import { CONTACT_LIMITS } from "@/lib/contact";
import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";

export function ContactSection({ contactInfo }: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
    from: "aegontech.dev",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [extraInfo, setExtraInfo] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFailed(false);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        from: formData.from ?? "aegontech.dev",
        userAgent:
          typeof navigator !== "undefined" ? navigator.userAgent : formData.userAgent,
        extra_info: extraInfo,
        receivedAt: new Date().toISOString(),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to submit contact form");
      }

      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "", from: "aegontech.dev" });
    } catch (error) {
      console.error("Failed to submit contact form:", error);
      setFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-sm border border-foreground/25 bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground transition-colors hover:border-foreground/40 focus:border-signal focus:bg-surface";

  const contactRows = [
    { icon: MapPin, label: "Address", value: contactInfo.address, href: undefined },
    { icon: Mail, label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: Phone, label: "Phone", value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/[^+\d]/g, "")}` },
  ];

  return (
    <section id="contact" className="relative scroll-mt-16 border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-8xl px-6 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left — invitation + metadata */}
          <div className="lg:col-span-5">
            <h2 className="text-balance text-section font-semibold text-foreground">
              Have something worth building?
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Tell us what you&apos;re trying to make. We&apos;ll reply within a
              couple of business days — usually with questions, sometimes with a
              plan.
            </p>

            <dl className="mt-10 space-y-4">
              {contactRows.map((row) => (
                <div key={row.label} className="flex items-start gap-4">
                  <row.icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <div>
                    <dt className="text-sm text-muted-foreground">
                      {row.label}
                    </dt>
                    <dd className="text-base text-foreground">
                      {row.href ? (
                        <a
                          href={row.href}
                          className="inline-flex min-h-11 items-center underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-signal hover:decoration-signal"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <span className="mt-1 block">{row.value}</span>
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-7">
            <div className="panel rounded-md p-6 sm:p-10">
              {isSubmitted ? (
                <div role="status" className="py-10">
                  <h3 className="text-2xl font-semibold text-foreground">Message sent</h3>
                  <p className="mt-3 text-base text-muted-foreground">
                    Thanks — we&apos;ll reply by email within a couple of business days.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="btn-quiet mt-8"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Spam trap: hidden from people and assistive tech */}
                  <div aria-hidden="true" className="hidden">
                    <input
                      type="text"
                      name="extra_info"
                      tabIndex={-1}
                      autoComplete="off"
                      value={extraInfo}
                      onChange={(e) => setExtraInfo(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="mb-2 block text-sm font-medium text-foreground"
                      >
                        Name
                      </label>
                      <input
                        id="c-name"
                        name="name"
                        autoComplete="name"
                        maxLength={CONTACT_LIMITS.name}
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className={inputClass}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-email"
                        className="mb-2 block text-sm font-medium text-foreground"
                      >
                        Email
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        autoComplete="email"
                        maxLength={CONTACT_LIMITS.email}
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className={inputClass}
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-message"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Project
                    </label>
                    <textarea
                      id="c-message"
                      name="message"
                      maxLength={CONTACT_LIMITS.message}
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className={`${inputClass} resize-y`}
                      placeholder="What are you trying to build?"
                    />
                  </div>

                  {failed ? (
                    <p
                      role="alert"
                      className="rounded-sm border border-destructive bg-destructive/10 px-4 py-3 text-base text-foreground"
                    >
                      Your message was not sent. Your text is still here: try
                      again, or email{" "}
                      <a href={`mailto:${contactInfo.email}`} className="text-link">
                        {contactInfo.email}
                      </a>
                      .
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-signal group disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
