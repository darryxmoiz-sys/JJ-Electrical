"use client";
import { motion } from "framer-motion";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleItalic?: string;
  subtitle: string;
}

export default function PageHero({ eyebrow, title, titleItalic, subtitle }: PageHeroProps) {
  return (
    <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 overflow-hidden bg-bone hairline-grid">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-ink/60 mb-6"
        >
          {eyebrow}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl text-ink leading-[1.02] mb-8"
        >
          {title}
          {titleItalic && <span className="italic"> {titleItalic}</span>}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
          className="rule w-24 mb-8 origin-left"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-lg text-ink/65 max-w-xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
