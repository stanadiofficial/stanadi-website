"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const projectData = [
  { id: 1, type: "realEstate" },
  { id: 2, type: "architecture" },
  { id: 3, type: "commercial" },
  { id: 4, type: "realEstate" },
  { id: 5, type: "architecture" },
] as const;

const copy = {
  ro: {
    heroLabel: "Servicii Foto/Video pentru agenții imobiliare și dezvoltatori",
    heroTitle: "Știi ce mergi să vezi înainte să te urci în mașină.",
    heroText:
      "Servicii foto/video de prezentare a imobilului destinat pentru vânzare/închiriere, care îi ajută pe cumpărători să înțeleagă proprietatea înainte de achiziționare.",
    heroAudience:
      "Ajutăm deopotrivă cumpărători și vânzători particulari, agenții imobiliare și dezvoltatori.",
    benefits: [
      "Mai puține vizionări inutile.",
      "Cumpărători mai bine informați.",
      "Vânzări mai eficiente.",
    ],
    recentCta: "Vezi proiectele recente",
    requestCta: "Solicită o producție",
    selected: "Proiecte selectate",
    recentTitle: "Proiecte recente",
    recentText:
      "O selecție de proiecte imobiliare, de arhitectură și comerciale.",
    allProjects: "Vezi toate proiectele",
    project: "Proiect",
    location: "Locație",
    realEstate: "Imobiliare",
    architecture: "Arhitectură",
    commercial: "Comercial",

    why: "Avantajele unui video imobiliar",
    whyTitle: "O imagine clară pentru clienții dumneavoastră.",
    whyText: [
      "Obțineți un avantaj real în piață, oferind o imagine detaliată a imobilului.",
      "Câștigați timp și încredere.",
      "Reduceți drastic numărul de clienți nehotărâți și comenzi anulate.",
    ],

    packages: [
      {
        name: "Film proprietate",
        description:
          "Un film clar de prezentare, construit pentru ca un cumpărător să înțeleagă proprietatea înainte de achiziție.",
      },
      {
        name: "Film + dronă",
        description:
          "Prezentare completă a proprietății și a împrejurimilor, cu filmare la sol și cadre aeriene.",
      },
      {
        name: "Producție personalizată",
        description:
          "Pentru dezvoltări, campanii și proprietăți care au nevoie de o abordare adaptată proiectului.",
      },
    ],
    contact: "Contact",
    contactTitle: "Spune-ne despre proprietate.",
    contactText:
      "Spune-ne ce proprietate vrei să prezinți, unde se află și ce urmărești. Îți recomandăm varianta potrivită de producție și răspundem în maximum 24 de ore.",
    responseLabel: "Timp de răspuns",
    responseTime: "Răspuns în maximum 24 de ore",
    availability: "Disponibilitate",
    availabilityValue: "România & locații selectate",
    heroPlaceholder: "Video principal — placeholder",
    imagePlaceholder: "Imagine proiect — placeholder",
  },

  en: {
    heroLabel: "Photo/Video services for real estate agencies and developers",
    heroTitle: "Know what you're visiting before you get in the car.",
    heroText:
      "Photo/video presentation services for properties intended for sale or rent, helping buyers understand the property before purchase.",
    heroAudience:
      "We help private buyers and sellers, real estate agencies and developers alike.",
    benefits: [
      "Fewer unnecessary viewings.",
      "Better informed buyers.",
      "More efficient sales.",
    ],
    recentCta: "View recent projects",
    requestCta: "Request a production",
    selected: "Selected work",
    recentTitle: "Recent projects",
    recentText:
      "A selection of recent real estate, architecture and commercial projects.",
    allProjects: "View all projects",
    project: "Project",
    location: "Location",
    realEstate: "Real Estate",
    architecture: "Architecture",
    commercial: "Commercial",
    why: "Advantages of real estate video",
    whyTitle: "A clear picture for your clients.",
    whyText: [
      "Gain a real advantage in the market by offering a detailed view of the property.",
      "Save time and build trust.",
      "Drastically reduce the number of hesitant clients and cancelled deals.",
    ],
    packages: [
      {
        name: "Property film",
        description:
          "A clear property presentation designed to help a buyer understand the property before purchase.",
      },
      {
        name: "Film + drone",
        description:
          "A complete presentation of the property and its surroundings using ground and aerial footage.",
      },
      {
        name: "Custom production",
        description:
          "For developments, campaigns and properties that need a project-specific approach.",
      },
    ],
    contact: "Contact",
    contactTitle: "Tell us about the property.",
    contactText:
      "Tell us what you want to present, where it is and what you need. We will recommend the right production option and reply within 24 hours.",
    responseLabel: "Response time",
    responseTime: "Reply within 24 hours",
    availability: "Availability",
    availabilityValue: "Romania & selected locations",
    heroPlaceholder: "Hero video — placeholder",
    imagePlaceholder: "Project image — placeholder",
  },

  fr: {
    heroLabel: "Services photo/vidéo pour agences immobilières et promoteurs",
    heroTitle: "Sachez ce que vous allez visiter avant de prendre la voiture.",
    heroText:
      "Services photo/vidéo de présentation de biens destinés à la vente ou à la location, afin d’aider les acheteurs à comprendre le bien avant l’achat.",
    heroAudience:
      "Nous accompagnons aussi bien les acheteurs et vendeurs particuliers que les agences immobilières et les promoteurs.",
    benefits: [
      "Moins de visites inutiles.",
      "Des acheteurs mieux informés.",
      "Des ventes plus efficaces.",
    ],
    recentCta: "Voir les projets récents",
    requestCta: "Demander une production",
    selected: "Projets sélectionnés",
    recentTitle: "Projets récents",
    recentText:
      "Une sélection de projets immobiliers, architecturaux et commerciaux.",
    allProjects: "Voir tous les projets",
    project: "Projet",
    location: "Lieu",
    realEstate: "Immobilier",
    architecture: "Architecture",
    commercial: "Commercial",
    why: "Les avantages d’une vidéo immobilière",
    whyTitle: "Une image claire pour vos clients.",
    whyText: [
      "Obtenez un véritable avantage sur le marché en offrant une vue détaillée du bien.",
      "Gagnez du temps et inspirez confiance.",
      "Réduisez fortement le nombre de clients indécis et de transactions annulées.",
    ],
    packages: [
      {
        name: "Film immobilier",
        description:
          "Une présentation claire du bien pour aider l’acheteur à le comprendre avant l’achat.",
      },
      {
        name: "Film + drone",
        description:
          "Une présentation complète du bien et de son environnement avec prises de vue au sol et aériennes.",
      },
      {
        name: "Production sur mesure",
        description:
          "Pour les programmes, campagnes et biens qui nécessitent une approche adaptée au projet.",
      },
    ],
    contact: "Contact",
    contactTitle: "Parlez-nous du bien.",
    contactText:
      "Dites-nous quel bien vous souhaitez présenter, où il se trouve et votre objectif. Nous vous recommanderons la production adaptée sous 24 heures maximum.",
    responseLabel: "Délai de réponse",
    responseTime: "Réponse sous 24 heures maximum",
    availability: "Disponibilité",
    availabilityValue: "Roumanie & lieux sélectionnés",
    heroPlaceholder: "Vidéo principale — emplacement",
    imagePlaceholder: "Image du projet — emplacement",
  },
} as const;

export default function HomePage() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <div className="bg-[#f7f5f2] text-[#161616]">
      <section className="px-5 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 md:px-10 md:pb-28 md:pt-32 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="aspect-[4/3] overflow-hidden bg-[#d8d4ce] sm:aspect-[16/10] md:aspect-[16/8]">
            <div className="flex h-full items-center justify-center px-6 text-center">
              <p className="text-xs uppercase tracking-[0.22em] text-[#6d6d6d]">
                {t.heroPlaceholder}
              </p>
            </div>
          </div>

          <div className="border-b border-black/10 pb-12 pt-9 sm:pb-16 sm:pt-12 md:pb-20 md:pt-16">
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6d6d6d] md:text-xs">
              {t.heroLabel}
            </p>

            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <h1 className="max-w-5xl font-display text-[2.65rem] font-light leading-[0.98] tracking-tight min-[390px]:text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                {t.heroTitle}
              </h1>

              <div className="lg:justify-self-end">
                <p className="max-w-md text-sm leading-7 text-[#5f5f5f] md:text-base">
                  {t.heroText}
                </p>

                <p className="mt-4 max-w-md text-sm leading-7 text-[#5f5f5f] md:text-base">
                  {t.heroAudience}
                </p>

                <div className="mt-6 space-y-1 text-sm leading-7">
                  {t.benefits.map((benefit) => (
                    <p key={benefit}>{benefit}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-stretch gap-3 min-[430px]:flex-row min-[430px]:items-center">
                  <Link
                    href="/portfolio/"
                    className="inline-flex min-h-12 items-center justify-center border border-black px-5 text-center text-[11px] font-medium uppercase tracking-[0.16em] min-[430px]:min-h-11 min-[430px]:justify-start min-[430px]:border-0 min-[430px]:border-b min-[430px]:px-0 min-[430px]:pb-1 min-[430px]:text-xs min-[430px]:tracking-[0.18em]"
                  >
                    {t.recentCta}
                  </Link>

                  <Link
                    href="/contact/"
                    className="inline-flex min-h-12 items-center justify-center border border-black/15 px-5 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[#6d6d6d] transition-colors hover:text-[#161616] min-[430px]:min-h-11 min-[430px]:justify-start min-[430px]:border-0 min-[430px]:px-0 min-[430px]:text-xs min-[430px]:tracking-[0.18em]"
                  >
                    {t.requestCta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 border-b border-black/10 pb-8 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6d6d6d] md:text-xs">
                {t.selected}
              </p>

              <h2 className="font-display text-4xl font-light tracking-tight sm:text-5xl md:text-6xl">
                {t.recentTitle}
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#6d6d6d]">
              {t.recentText}
            </p>
          </div>

          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
            {projectData.map((project, index) => {
              const columnClass =
                index === 0
                  ? "lg:col-span-7"
                  : index === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-4";

              const category = t[project.type];

              return (
                <article key={project.id} className={columnClass}>
                  <Link href="/portfolio/" className="group block">
                    <div className="aspect-[4/3] overflow-hidden bg-[#d8d4ce]">
                      <div className="flex h-full items-center justify-center px-6 text-center transition-transform duration-500 group-hover:scale-[1.02]">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#6d6d6d]">
                          {t.imagePlaceholder}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-black/10 pt-4">
                      <div className="flex flex-col items-start gap-2 min-[430px]:flex-row min-[430px]:justify-between min-[430px]:gap-4">
                        <div>
                          <h3 className="font-display text-2xl font-light">
                            {t.project} {String(project.id).padStart(2, "0")}
                          </h3>
                          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#6d6d6d]">
                            {category}
                          </p>
                        </div>
                        <p className="text-xs text-[#6d6d6d]">{t.location}</p>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-16 border-t border-black/10 pt-8 text-center md:mt-20">
            <Link
              href="/portfolio/"
              className="inline-flex min-h-11 items-center border-b border-black pb-1 text-xs font-medium uppercase tracking-[0.18em]"
            >
              {t.allProjects}
            </Link>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-y border-black/10 bg-[#f1eee9] px-5 py-20 sm:px-6 md:px-10 md:py-28 lg:px-16"
      >
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6d6d6d] md:text-xs">
              {t.why}
            </p>

            <h2 className="max-w-xl font-display text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-6xl">
              {t.whyTitle}
            </h2>

            <div className="mt-7 max-w-lg space-y-2 text-sm leading-7 text-[#5f5f5f] md:text-base">
              {t.whyText.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div className="border-t border-black/10">
            {t.packages.map((item, index) => (
              <article
                key={item.name}
                className="grid gap-3 border-b border-black/10 py-7 min-[520px]:grid-cols-[56px_170px_1fr] min-[520px]:items-start md:grid-cols-[70px_190px_1fr] md:gap-4 md:py-9"
              >
                <p className="text-xs tracking-[0.16em] text-[#6d6d6d]">
                  0{index + 1}
                </p>
                <h3 className="font-display text-2xl font-light">
                  {item.name}
                </h3>
                <p className="max-w-xl text-sm leading-7 text-[#5f5f5f]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="px-5 py-20 sm:px-6 md:px-10 md:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 border-b border-black/10 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:pb-20">
            <div>
              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6d6d6d] md:text-xs">
                {t.contact}
              </p>

              <h2 className="max-w-3xl font-display text-5xl font-light leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
                {t.contactTitle}
              </h2>
            </div>

            <div className="lg:justify-self-end">
              <p className="max-w-sm text-sm leading-7 text-[#5f5f5f] md:text-base">
                {t.contactText}
              </p>
              <Link
                href="/contact/"
                className="mt-7 inline-flex min-h-11 items-center border-b border-black pb-1 text-xs font-medium uppercase tracking-[0.18em]"
              >
                {t.requestCta}
              </Link>
            </div>
          </div>

          <div className="grid gap-7 py-10 text-sm min-[520px]:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#6d6d6d]">
                Email
              </p>
              <a href="mailto:hello.stanadi@gmail.com">
                hello.stanadi@gmail.com
              </a>
            </div>

            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#6d6d6d]">
                {t.responseLabel}
              </p>
              <p>{t.responseTime}</p>
            </div>

            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#6d6d6d]">
                Instagram
              </p>
              <a href="#" aria-label="STANADI Instagram">
                @stanadi
              </a>
            </div>

            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#6d6d6d]">
                {t.availability}
              </p>
              <p>{t.availabilityValue}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}