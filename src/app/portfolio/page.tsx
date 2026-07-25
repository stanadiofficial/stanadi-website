import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/ui/motion-primitives";
import { PageHero } from "@/components/layout/PageHero";
import { portfolioItems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected cinematic real estate and commercial film productions by STANADI.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work that moves at the pace of luxury"
        description="Property films, architecture pieces, and brand stories — each built with cinematic intent."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-8 md:grid-cols-2">
            {portfolioItems.map((item, index) => (
              <FadeIn key={item.slug} delay={index % 4}>
                <article className="group overflow-hidden border border-white/10 bg-stanadi-charcoal">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-8 md:p-10">
                    <p className="eyebrow text-stanadi-silver">
                      {item.category} · {item.year}
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-light">
                      {item.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-stanadi-silver md:text-base">
                      {item.description}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
