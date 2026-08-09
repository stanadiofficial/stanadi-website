import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Despre STANADI",
  description: "Conținutul despre STANADI este integrat în pagina principală.",
  robots: { index: false, follow: true },
};

export default function LegacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
