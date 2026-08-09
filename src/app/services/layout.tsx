import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicii STANADI",
  description: "Pachetele STANADI sunt integrate în pagina principală.",
  robots: { index: false, follow: true },
};

export default function LegacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
