export const siteConfig = {
  name: "STANADI",
  tagline: "Filme imobiliare pentru decizii mai bine informate",
  description:
    "STANADI creează filme de prezentare pentru agenții imobiliare și dezvoltatori, pentru mai puține vizionări inutile și cumpărători mai bine informați.",
  email: "hello.stanadi@gmail.com",
  phone: "",
  location: "România",
  url: "https://stanadi.com",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio/", label: "Portfolio" },
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

export type PortfolioItem = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  featured?: boolean;
};

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "azure-residence",
    title: "Azure Residence",
    category: "Real Estate",
    year: "2025",
    description:
      "A twilight narrative through glass, water, and light — designed to sell the feeling of arrival.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    slug: "monolith-tower",
    title: "Monolith Tower",
    category: "Architecture",
    year: "2025",
    description:
      "Vertical rhythm and shadow play across a landmark commercial development.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    slug: "atelier-noir",
    title: "Atelier Noir",
    category: "Commercial",
    year: "2024",
    description:
      "Brand film for a luxury atelier — restrained motion, precise craft.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    slug: "coastal-estate",
    title: "Coastal Estate",
    category: "Real Estate",
    year: "2024",
    description: "Ocean horizon, interior warmth, and the pace of private living.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "form-studio",
    title: "Form Studio",
    category: "Commercial",
    year: "2024",
    description: "Product and space in dialogue — minimal frames, maximum intent.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "summit-penthouse",
    title: "Summit Penthouse",
    category: "Real Estate",
    year: "2023",
    description: "City lights as backdrop; interiors as the hero.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
  },
];

export type Service = {
  id: string;
  title: string;
  summary: string;
  details: string[];
};

export const services: Service[] = [
  {
    id: "real-estate",
    title: "Luxury Real Estate Films",
    summary:
      "Property stories that feel like cinema — pacing, light, and emotion built for high-value listings.",
    details: [
      "Cinematic walkthroughs & hero edits",
      "Agent & developer brand integration",
      "Social cut-downs for campaigns",
    ],
  },
  {
    id: "commercial",
    title: "Commercial & Brand",
    summary:
      "Distinctive films for brands that value restraint, craft, and a premium visual language.",
    details: [
      "Launch & campaign films",
      "Documentary-style brand pieces",
      "Multi-format delivery",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Spaces",
    summary:
      "Spatial storytelling for architects and developers — structure, material, and atmosphere.",
    details: [
      "Project films & case studies",
      "Time-lapse & detail sequences",
      "Award & press submissions",
    ],
  },
  {
    id: "post",
    title: "Post & Finishing",
    summary:
      "Color, sound, and polish aligned with a cinematic standard from first frame to final export.",
    details: [
      "Color grading & mastering",
      "Sound design & mix",
      "Delivery for web, broadcast & events",
    ],
  },
];

export const aboutContent = {
  headline: "We film spaces the way they are meant to be felt.",
  paragraphs: [
    "STANADI is a boutique production studio focused on cinematic real estate and commercial work. We combine precise cinematography with editorial restraint — every frame intentional, every cut in service of the story.",
    "Our clients are developers, agencies, and brands who expect the same level of finish in film as they do in architecture and design. We work lean crews, move quietly on set, and deliver work that holds on the largest screen and the smallest phone.",
  ],
  stats: [
    { value: "120+", label: "Projects delivered" },
    { value: "12", label: "Countries" },
    { value: "8", label: "Years in motion" },
  ],
};
