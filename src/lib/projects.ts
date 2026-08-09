export type Language = "ro" | "en" | "fr";

export type LocalizedText = {
  ro: string;
  en: string;
  fr: string;
};

export type Project = {
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  location: LocalizedText;
  year: string;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  result: LocalizedText;
  cover: string;
  video: string;
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: "project-01",
    title: {
      ro: "Proiect 01",
      en: "Project 01",
      fr: "Projet 01",
    },
    category: {
      ro: "Imobiliare",
      en: "Real Estate",
      fr: "Immobilier",
    },
    location: {
      ro: "Cluj-Napoca",
      en: "Cluj-Napoca",
      fr: "Cluj-Napoca",
    },
    year: "2026",
    summary: {
      ro: "Placeholder pentru descrierea scurtă a proiectului. Aici vom explica proprietatea și scopul filmului.",
      en: "Placeholder for the short project description. This is where we will explain the property and the purpose of the film.",
      fr: "Texte temporaire pour la courte description du projet. Nous expliquerons ici le bien et l'objectif du film.",
    },
    challenge: {
      ro: "Ce trebuia să înțeleagă cumpărătorul înainte de vizionare.",
      en: "What the buyer needed to understand before the viewing.",
      fr: "Ce que l'acheteur devait comprendre avant la visite.",
    },
    solution: {
      ro: "Cum a fost construit filmul pentru a prezenta clar proprietatea.",
      en: "How the film was built to present the property clearly.",
      fr: "Comment le film a été conçu pour présenter clairement le bien.",
    },
    result: {
      ro: "Aici vom adăuga ulterior rezultatul real sau observațiile agenției.",
      en: "The real outcome or agency feedback will be added here later.",
      fr: "Le résultat réel ou le retour de l'agence sera ajouté ici plus tard.",
    },
    cover: "/projects/project-01/cover.jpg",
    video: "/projects/project-01/main.mp4",
    gallery: [
      "/projects/project-01/01.jpg",
      "/projects/project-01/02.jpg",
      "/projects/project-01/03.jpg",
      "/projects/project-01/04.jpg",
    ],
  },
  {
    slug: "project-02",
    title: { ro: "Proiect 02", en: "Project 02", fr: "Projet 02" },
    category: { ro: "Arhitectură", en: "Architecture", fr: "Architecture" },
    location: { ro: "București", en: "Bucharest", fr: "Bucarest" },
    year: "2026",
    summary: {
      ro: "Placeholder pentru proiectul doi.",
      en: "Placeholder for project two.",
      fr: "Texte temporaire pour le projet deux.",
    },
    challenge: {
      ro: "Problema principală pe care prezentarea trebuia să o rezolve.",
      en: "The main problem the presentation needed to solve.",
      fr: "Le principal problème que la présentation devait résoudre.",
    },
    solution: {
      ro: "Structura filmului și informațiile puse în prim-plan.",
      en: "The film structure and the information brought forward.",
      fr: "La structure du film et les informations mises en avant.",
    },
    result: {
      ro: "Rezultatul va fi completat după publicarea proiectului.",
      en: "The outcome will be completed after the project is published.",
      fr: "Le résultat sera complété après la publication du projet.",
    },
    cover: "/projects/project-02/cover.jpg",
    video: "/projects/project-02/main.mp4",
    gallery: [
      "/projects/project-02/01.jpg",
      "/projects/project-02/02.jpg",
      "/projects/project-02/03.jpg",
      "/projects/project-02/04.jpg",
    ],
  },
  {
    slug: "project-03",
    title: { ro: "Proiect 03", en: "Project 03", fr: "Projet 03" },
    category: { ro: "Comercial", en: "Commercial", fr: "Commercial" },
    location: { ro: "Brașov", en: "Brașov", fr: "Brașov" },
    year: "2026",
    summary: {
      ro: "Placeholder pentru proiectul trei.",
      en: "Placeholder for project three.",
      fr: "Texte temporaire pour le projet trois.",
    },
    challenge: {
      ro: "Ce trebuia clarificat înainte ca un client să programeze o vizionare.",
      en: "What needed to be clarified before a client booked a viewing.",
      fr: "Ce qui devait être clarifié avant qu'un client réserve une visite.",
    },
    solution: {
      ro: "Cum filmul a prezentat spațiul, accesul și contextul proprietății.",
      en: "How the film presented the space, access and property context.",
      fr: "Comment le film a présenté l'espace, l'accès et le contexte du bien.",
    },
    result: {
      ro: "Rezultat placeholder.",
      en: "Outcome placeholder.",
      fr: "Résultat temporaire.",
    },
    cover: "/projects/project-03/cover.jpg",
    video: "/projects/project-03/main.mp4",
    gallery: [
      "/projects/project-03/01.jpg",
      "/projects/project-03/02.jpg",
      "/projects/project-03/03.jpg",
      "/projects/project-03/04.jpg",
    ],
  },
  {
    slug: "project-04",
    title: { ro: "Proiect 04", en: "Project 04", fr: "Projet 04" },
    category: { ro: "Imobiliare", en: "Real Estate", fr: "Immobilier" },
    location: { ro: "Sibiu", en: "Sibiu", fr: "Sibiu" },
    year: "2026",
    summary: {
      ro: "Placeholder pentru proiectul patru.",
      en: "Placeholder for project four.",
      fr: "Texte temporaire pour le projet quatre.",
    },
    challenge: {
      ro: "Aspectele care necesitau mai mult decât fotografii.",
      en: "The aspects that needed more than photographs.",
      fr: "Les aspects qui nécessitaient plus que des photographies.",
    },
    solution: {
      ro: "Prezentarea fluxului proprietății și a relației dintre spații.",
      en: "Showing the flow of the property and the relationship between spaces.",
      fr: "Présenter la circulation du bien et la relation entre les espaces.",
    },
    result: {
      ro: "Rezultat placeholder.",
      en: "Outcome placeholder.",
      fr: "Résultat temporaire.",
    },
    cover: "/projects/project-04/cover.jpg",
    video: "/projects/project-04/main.mp4",
    gallery: [
      "/projects/project-04/01.jpg",
      "/projects/project-04/02.jpg",
      "/projects/project-04/03.jpg",
      "/projects/project-04/04.jpg",
    ],
  },
  {
    slug: "project-05",
    title: { ro: "Proiect 05", en: "Project 05", fr: "Projet 05" },
    category: { ro: "Arhitectură", en: "Architecture", fr: "Architecture" },
    location: { ro: "Oradea", en: "Oradea", fr: "Oradea" },
    year: "2026",
    summary: {
      ro: "Placeholder pentru proiectul cinci.",
      en: "Placeholder for project five.",
      fr: "Texte temporaire pour le projet cinq.",
    },
    challenge: {
      ro: "Ce trebuia transmis rapid unui cumpărător interesat.",
      en: "What needed to be communicated quickly to an interested buyer.",
      fr: "Ce qui devait être communiqué rapidement à un acheteur intéressé.",
    },
    solution: {
      ro: "O prezentare simplă, clară și ușor de urmărit.",
      en: "A simple, clear and easy-to-follow presentation.",
      fr: "Une présentation simple, claire et facile à suivre.",
    },
    result: {
      ro: "Rezultat placeholder.",
      en: "Outcome placeholder.",
      fr: "Résultat temporaire.",
    },
    cover: "/projects/project-05/cover.jpg",
    video: "/projects/project-05/main.mp4",
    gallery: [
      "/projects/project-05/01.jpg",
      "/projects/project-05/02.jpg",
      "/projects/project-05/03.jpg",
      "/projects/project-05/04.jpg",
    ],
  },
];
