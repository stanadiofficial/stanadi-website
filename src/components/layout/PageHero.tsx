"use client";

import { motion } from "framer-motion";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-white/10 bg-stanadi-charcoal pt-28 md:pt-32">
      <div className="section-padding !pb-20 !pt-8">
        <div className="container-narrow">
          {eyebrow && (
            <motion.p
              className="eyebrow mb-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            className="heading-display max-w-3xl text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p
              className="mt-6 max-w-2xl text-base leading-relaxed text-stanadi-silver md:text-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
