"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { FadeIn, SectionHeading } from "@/components/ui/motion-primitives";
import { siteConfig } from "@/lib/content";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="section-padding border-t border-white/10 bg-stanadi-charcoal">
      <div className="container-wide">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <SectionHeading
              eyebrow="Contact"
              title="Let's shape your next film"
              description="Share your property, campaign, or timeline — we'll respond within one business day."
            />

            <ul className="mt-10 space-y-5 text-sm text-stanadi-mist">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{siteConfig.location}</span>
              </li>
            </ul>
          </FadeIn>

          <FadeIn delay={2}>
            {submitted ? (
              <div className="border border-white/20 bg-white/5 p-10 text-center">
                <p className="font-display text-2xl font-light">Thank you.</p>
                <p className="mt-4 text-sm text-stanadi-silver">
                  We&apos;ve received your message and will be in touch shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6 border border-white/10 bg-stanadi-black/40 p-8 md:p-10"
              >
                <div>
                  <label htmlFor="name" className="eyebrow mb-2 block">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-white"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="eyebrow mb-2 block">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-white"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="eyebrow mb-2 block">
                    Project details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full border border-white/30 bg-white/5 px-8 py-4 text-xs font-medium uppercase tracking-cinematic transition-colors hover:border-white hover:bg-white hover:text-stanadi-black md:w-auto"
                >
                  Send inquiry
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
