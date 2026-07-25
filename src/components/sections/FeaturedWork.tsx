import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn, SectionHeading } from "@/components/ui/motion-primitives";
import { portfolioItems } from "@/lib/content";

export function FeaturedWork() {
  const featured = portfolioItems.filter((item) => item.featured);

  return (
    <section id="work" className="section-padding border-t border-white/10">
      <div className="container-wide">
        <FadeIn>
          <SectionHeading
            eyebrow="Selected work"
            title="Featured productions"
            description="A glimpse of recent real estate, architecture, and commercial films — crafted for premium brands and spaces."
          />
        </FadeIn>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, index) => (
            <FadeIn key={item.slug} delay={index}>
              <Link
                href="/portfolio/"
                className="group relative block overflow-hidden bg-stanadi-charcoal"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stanadi-black/90 via-stanadi-black/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="eyebrow text-stanadi-mist">
                    {item.category} · {item.year}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-light text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 text-sm text-stanadi-silver">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-cinematic text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    View project
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center md:mt-16">
          <Link
            href="/portfolio/"
            className="eyebrow link-underline inline-block pb-1 text-stanadi-mist hover:text-white"
          >
            View full portfolio
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
