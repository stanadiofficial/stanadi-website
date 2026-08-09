"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { projects } from "@/lib/projects";

const copy = {
  ro: {
    eyebrow: "Portofoliu",
    title: "Toate proiectele.",
    intro:
      "Aici vor fi toate proiectele STANADI. Fiecare proiect va avea propria pagină cu film, imagini și informațiile relevante.",
    view: "Vezi proiectul",
  },
  en: {
    eyebrow: "Portfolio",
    title: "All projects.",
    intro:
      "This is where all STANADI projects will live. Each project will have its own page with film, images and relevant information.",
    view: "View project",
  },
  fr: {
    eyebrow: "Portfolio",
    title: "Tous les projets.",
    intro:
      "Tous les projets STANADI seront présentés ici. Chaque projet aura sa propre page avec film, images et informations utiles.",
    view: "Voir le projet",
  },
} as const;

export default function PortfolioPage() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <div className="min-h-screen bg-[#f7f5f2] text-[#161616]">
      <section className="px-5 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-32 md:px-10 md:pb-20 md:pt-40 lg:px-16">
        <div className="mx-auto max-w-7xl border-b border-black/10 pb-12 md:pb-16">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6d6d6d] md:text-xs">
            {t.eyebrow}
          </p>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h1 className="font-display text-[2.75rem] font-light leading-[0.98] tracking-tight min-[390px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
              {t.title}
            </h1>
            <p className="max-w-md text-sm leading-7 text-[#5f5f5f] md:text-base lg:justify-self-end">
              {t.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-6 sm:pb-24 md:px-10 md:pb-32 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-x-6 gap-y-12 sm:grid-cols-2 md:gap-y-14">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className={index % 3 === 0 ? "sm:col-span-2" : ""}
            >
              <Link href={`/portfolio/${project.slug}/`} className="group block">
                <div
                  className={`overflow-hidden bg-[#d8d4ce] ${
                    index % 3 === 0 ? "aspect-[16/8]" : "aspect-[4/3]"
                  }`}
                >
                  <div className="flex h-full items-center justify-center px-6 text-center transition-transform duration-500 group-hover:scale-[1.015]">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#6d6d6d]">
                      {project.title[language]} — cover
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-2 border-t border-black/10 pt-4 min-[430px]:grid-cols-[1fr_auto] min-[430px]:gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-light md:text-3xl">
                      {project.title[language]}
                    </h2>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#6d6d6d]">
                      {project.category[language]} · {project.location[language]}
                    </p>
                  </div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6d6d6d] sm:text-right">
                    {t.view}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
