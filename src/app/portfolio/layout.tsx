import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Filme Imobiliare — Proiecte",
  description:
    "Portofoliul STANADI: filme de prezentare pentru proprietăți, agenții imobiliare și dezvoltatori.",
  alternates: {
    canonical: "/portfolio/",
  },
  openGraph: {
    title: "Filme Imobiliare — Proiecte | STANADI",
    description:
      "Portofoliul STANADI: filme de prezentare pentru proprietăți, agenții imobiliare și dezvoltatori.",
    url: "/portfolio/",
    type: "website",
  },
};

export default function PortfolioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
