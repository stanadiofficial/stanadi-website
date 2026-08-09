"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  type Language,
  useLanguage,
} from "@/components/i18n/LanguageProvider";

const labels = {
  ro: {
    projects: "Proiecte",
    contact: "Contact",
    openMenu: "Deschide meniul",
    closeMenu: "Închide meniul",
  },
  en: {
    projects: "Projects",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  fr: {
    projects: "Projets",
    contact: "Contact",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
} as const;

const languages: Language[] = ["ro", "en", "fr"];

export function Navbar() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = labels[language];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const languageButtons = (
    <div className="flex items-center gap-3" aria-label="Language selector">
      {languages.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => {
            setLanguage(item);
            if (open) setOpen(false);
          }}
          className={`min-h-11 px-1 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors ${
            language === item
              ? "text-[#161616]"
              : "text-[#8a8782] hover:text-[#161616]"
          }`}
          aria-pressed={language === item}
        >
          {item}
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        open
          ? "border-black/10 bg-[#f7f5f2]"
          : scrolled
            ? "border-black/10 bg-[#f7f5f2]/95 backdrop-blur-md"
            : "border-transparent bg-[#f7f5f2]"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 md:px-10 lg:px-16">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-sm font-medium uppercase tracking-[0.32em] text-[#161616]"
          aria-label="STANADI"
        >
          STANADI
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-8" aria-label="Main navigation">
            <Link
              href="/portfolio/"
              className="link-underline pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6d6d6d] transition-colors hover:text-[#161616]"
            >
              {t.projects}
            </Link>

            <Link
              href="/contact/"
              className="link-underline pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6d6d6d] transition-colors hover:text-[#161616]"
            >
              {t.contact}
            </Link>
          </nav>

          <span className="h-4 w-px bg-black/10" aria-hidden />
          {languageButtons}
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center text-[#161616] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? t.closeMenu : t.openMenu}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 bottom-0 top-20 overflow-y-auto border-t border-black/10 bg-[#f7f5f2] md:hidden"
        >
          <div className="px-5 py-6 sm:px-6">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              <Link
                href="/portfolio/"
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-black/10 text-base text-[#161616]"
              >
                {t.projects}
              </Link>

              <Link
                href="/contact/"
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-black/10 text-base text-[#161616]"
              >
                {t.contact}
              </Link>
            </nav>

            <div className="mt-6">{languageButtons}</div>
          </div>
        </div>
      )}
    </header>
  );
}
