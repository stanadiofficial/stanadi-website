import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Trimite detaliile proprietății sau proiectului imobiliar către STANADI. Răspuns în maximum 24 de ore.",
  alternates: {
    canonical: "/contact/",
  },
  openGraph: {
    title: "Contact | STANADI",
    description:
      "Trimite detaliile proprietății sau proiectului imobiliar către STANADI. Răspuns în maximum 24 de ore.",
    url: "/contact/",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
