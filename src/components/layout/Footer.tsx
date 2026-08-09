"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const copy = {
  ro: {
    line: "Servicii foto/video de prezentare pentru proprietari, agenții și dezvoltatori.",
    projects: "Proiecte",
    contact: "Contact",
    rights: "Toate drepturile rezervate.",
  },
  en: {
    line: "Photo/video presentation services for property owners, agencies and developers.",
    projects: "Projects",
    contact: "Contact",
    rights: "All rights reserved.",
  },
  fr: {
    line: "Services photo/vidéo de présentation pour propriétaires, agences et promoteurs.",
    projects: "Projets",
    contact: "Contact",
    rights: "Tous droits réservés.",
  },
} as const;

export function Footer() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <footer className="bg-[#161616] px-5 py-10 text-[#f7f5f2] sm:px-6 sm:py-12 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.32em]">
              STANADI
            </p>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
              {t.line}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-7 gap-y-3 text-xs uppercase tracking-[0.16em] text-white/70">
            <Link
              href="/portfolio/"
              className="transition-colors hover:text-white"
            >
              {t.projects}
            </Link>
            <Link
              href="/contact/"
              className="transition-colors hover:text-white"
            >
              {t.contact}
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-2 pt-7 text-[10px] uppercase tracking-[0.14em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} STANADI. {t.rights}
          </p>
          <p>Property video production</p>
        </div>
      </div>
    </footer>
  );
}