"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { projects } from "@/lib/projects";

const copy = {
  ro: {
    back: "Înapoi la proiecte",
    video: "Video principal — placeholder",
    project: "Proiect",
    year: "An",
    challenge: "Problema",
    solution: "Soluția",
    result: "Rezultatul",
    gallery: "Galerie",
    galleryImage: "Imagine galerie",
    next: "Următorul proiect",
    missing: "Proiectul nu a fost găsit.",
  },
  en: {
    back: "Back to projects",
    video: "Main video — placeholder",
    project: "Project",
    year: "Year",
    challenge: "Challenge",
    solution: "Solution",
    result: "Result",
    gallery: "Gallery",
    galleryImage: "Gallery image",
    next: "Next project",
    missing: "Project not found.",
  },
  fr: {
    back: "Retour aux projets",
    video: "Vidéo principale — emplacement",
    project: "Projet",
    year: "Année",
    challenge: "Problème",
    solution: "Solution",
    result: "Résultat",
    gallery: "Galerie",
    galleryImage: "Image de galerie",
    next: "Projet suivant",
    missing: "Projet introuvable.",
  },
} as const;

export function ProjectPageClient({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const t = copy[language];

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#f7f5f2] px-5 pt-36 text-[#161616] sm:px-6 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-display text-4xl">{t.missing}</p>
          <Link
            href="/portfolio/"
            className="mt-8 inline-flex border-b border-black pb-1 text-xs uppercase tracking-[0.18em]"
          >
            {t.back}
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="bg-[#f7f5f2] text-[#161616]">
      <section className="px-5 pb-12 pt-24 sm:px-6 sm:pb-14 sm:pt-32 md:px-10 md:pt-40 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/portfolio/"
            className="inline-flex border-b border-black/30 pb-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#6d6d6d] transition-colors hover:text-[#161616]"
          >
            {t.back}
          </Link>

          <div className="mt-10 grid gap-10 border-b border-black/10 pb-12 md:pb-16 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-[#6d6d6d]">
                {project.category[language]}
              </p>

              <h1 className="font-display text-[2.75rem] font-light leading-[0.98] tracking-tight min-[390px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
                {project.title[language]}
              </h1>
            </div>

            <div className="grid grid-cols-2 gap-5 text-sm sm:gap-6 lg:justify-self-end">
              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-[#6d6d6d]">
                  {t.project}
                </p>
                <p>{project.location[language]}</p>
              </div>

              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-[#6d6d6d]">
                  {t.year}
                </p>
                <p>{project.year}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-6 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="aspect-video overflow-hidden bg-[#d8d4ce]">
            <div className="flex h-full items-center justify-center px-6 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#6d6d6d]">
                {t.video}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="max-w-lg font-display text-3xl font-light leading-tight md:text-4xl">
              {project.summary[language]}
            </p>
          </div>

          <div className="border-t border-black/10">
            {[
              [t.challenge, project.challenge[language]],
              [t.solution, project.solution[language]],
              [t.result, project.result[language]],
            ].map(([label, value]) => (
              <div
                key={label}
                className="grid gap-3 border-b border-black/10 py-7 min-[520px]:grid-cols-[140px_1fr] min-[520px]:gap-4 md:grid-cols-[160px_1fr] md:py-9"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#6d6d6d]">
                  {label}
                </p>
                <p className="max-w-xl text-sm leading-7 text-[#5f5f5f] md:text-base">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-20 sm:px-6 md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-[10px] font-medium uppercase tracking-[0.18em] text-[#6d6d6d]">
            {t.gallery}
          </p>

          <div className="grid gap-4 sm:grid-cols-2 md:gap-6">
            {project.gallery.map((image, index) => (
              <div
                key={image}
                className={`overflow-hidden bg-[#d8d4ce] ${
                  index === 0 ? "aspect-[16/8] sm:col-span-2" : "aspect-[4/3]"
                }`}
              >
                <div className="flex h-full items-center justify-center px-6 text-center">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#6d6d6d]">
                    {t.galleryImage} {index + 1}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-16 sm:px-6 md:px-10 md:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <Link href={`/portfolio/${nextProject.slug}/`} className="group block">
            <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#6d6d6d]">
              {t.next}
            </p>

            <div className="flex items-end justify-between gap-4 sm:gap-6">
              <h2 className="font-display text-4xl font-light sm:text-5xl md:text-6xl">
                {nextProject.title[language]}
              </h2>
              <span className="text-2xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
