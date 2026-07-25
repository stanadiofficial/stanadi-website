import Link from "next/link";
import { FadeIn, SectionHeading } from "@/components/ui/motion-primitives";
import { services } from "@/lib/content";

export function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-stanadi-charcoal">
      <div className="container-wide">
        <FadeIn>
          <SectionHeading
            eyebrow="Services"
            title="Production, refined"
            description="From first scout to final master — full-service cinematic production for property and brand."
          />
        </FadeIn>

        <div className="mt-16 divide-y divide-white/10 border-y border-white/10">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index}>
              <article className="grid gap-6 py-10 md:grid-cols-12 md:items-start md:gap-10 md:py-12">
                <div className="md:col-span-1">
                  <span className="eyebrow text-stanadi-silver">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-display text-2xl font-light md:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-stanadi-silver md:text-base">
                    {service.summary}
                  </p>
                </div>
                <ul className="md:col-span-6 md:pt-1">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="border-t border-white/10 py-3 text-sm text-stanadi-mist first:border-t-0 md:first:border-t"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12">
          <Link
            href="/services/"
            className="eyebrow link-underline inline-block pb-1 text-stanadi-mist hover:text-white"
          >
            Explore all services
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
