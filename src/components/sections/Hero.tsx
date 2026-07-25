"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/motion-primitives";
import { siteConfig } from "@/lib/content";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1478720568477-152d9b764e63?auto=format&fit=crop&w=2400&q=80";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stanadi-black via-stanadi-black/70 to-stanadi-black/30" />
        <div className="absolute inset-0 cinematic-vignette" />
      </div>

      <div className="relative z-10 w-full section-padding pb-20 pt-32 md:pb-28">
        <div className="container-wide max-w-5xl">
          <motion.p
            className="eyebrow mb-6 text-stanadi-mist"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {siteConfig.name} · Video Production
          </motion.p>

          <motion.h1
            className="font-display text-4xl font-light leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Cinematic Real Estate &amp; Commercial Films
          </motion.h1>

          <motion.p
            className="mt-8 max-w-xl text-base leading-relaxed text-stanadi-mist md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8 }}
          >
            <ButtonLink href="/portfolio/">View Portfolio</ButtonLink>
            <ButtonLink href="/contact/" variant="ghost">
              Start a project
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        aria-hidden
      >
        <div className="h-12 w-px bg-gradient-to-b from-transparent via-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}
