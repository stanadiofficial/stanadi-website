import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a cinematic real estate or commercial film project with STANADI.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about your space"
        description="New development, listing campaign, or brand launch — we'd love to hear the brief."
      />
      <ContactSection />
    </>
  );
}
