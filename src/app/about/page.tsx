import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/ui/motion-primitives";
import { PageHero } from "@/components/layout/PageHero";
import { aboutContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "STANADI is a boutique cinematic video production studio for luxury real estate and commercial brands.",
};

const STUDIO_IMAGE =
  "https://images.unsplash.com/photo-1598899134739-46b5c7c2a1f2?auto=format&fit=crop&w=1600&q=80";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Quiet sets. Bold frames."
        description="We partner with teams who treat film as part of the product — not an afterthought."
      />

      <section className="section-padding">
        <div className="container-wide grid gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <div className="space-y-6">
              <h2 className="font-display text-3xl font-light md:text-4xl">
                {aboutContent.headline}
              </h2>
              {aboutContent.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-sm leading-relaxed text-stanadi-silver md:text-base"
                >
                  {p}
                </p>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={2}>
            <div className="relative aspect-[16/10] overflow-hidden bg-stanadi-charcoal">
              <Image
                src={STUDIO_IMAGE}
                alt="Film production environment"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn className="container-wide mt-20 grid gap-8 border-t border-white/10 pt-16 sm:grid-cols-3">
          {aboutContent.stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-4xl font-light md:text-5xl">{stat.value}</p>
              <p className="mt-3 eyebrow text-stanadi-silver">{stat.label}</p>
            </div>
          ))}
        </FadeIn>
      </section>
    </>
  );
}
