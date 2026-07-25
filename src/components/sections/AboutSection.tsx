import Image from "next/image";
import Link from "next/link";
import { FadeIn, SectionHeading } from "@/components/ui/motion-primitives";
import { aboutContent } from "@/lib/content";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1574717024653-61fd2cf4a44e?auto=format&fit=crop&w=1200&q=80";

export function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <div className="relative aspect-[4/5] overflow-hidden bg-stanadi-charcoal lg:aspect-[3/4]">
              <Image
                src={ABOUT_IMAGE}
                alt="Cinematography on set"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-stanadi-black/20" />
            </div>
          </FadeIn>

          <div>
            <FadeIn delay={1}>
              <SectionHeading eyebrow="About" title={aboutContent.headline} />
            </FadeIn>
            <div className="mt-8 space-y-6">
              {aboutContent.paragraphs.map((paragraph, i) => (
                <FadeIn key={i} delay={i + 2}>
                  <p className="text-sm leading-relaxed text-stanadi-silver md:text-base">
                    {paragraph}
                  </p>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={4} className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
              {aboutContent.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-light md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-cinematic text-stanadi-silver">
                    {stat.label}
                  </p>
                </div>
              ))}
            </FadeIn>

            <FadeIn delay={5} className="mt-10">
              <Link
                href="/about/"
                className="eyebrow link-underline inline-block pb-1 text-stanadi-mist hover:text-white"
              >
                Our story
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
