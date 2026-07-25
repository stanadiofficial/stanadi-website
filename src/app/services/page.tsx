import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/motion-primitives";
import { PageHero } from "@/components/layout/PageHero";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Luxury real estate films, commercial production, architecture storytelling, and post finishing by STANADI.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="End-to-end cinematic production"
        description="Structured for developers, agencies, and brands who expect precision on set and in post."
      />

      <section className="section-padding">
        <div className="container-narrow space-y-16 md:space-y-24">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index}>
              <article className="border-t border-white/10 pt-12 first:border-t-0 first:pt-0">
                <p className="eyebrow text-stanadi-silver">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-4 font-display text-3xl font-light md:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-stanadi-silver">
                  {service.summary}
                </p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="border border-white/10 px-5 py-4 text-sm text-stanadi-mist"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
