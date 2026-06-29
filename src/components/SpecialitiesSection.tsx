"use client";
import { motion } from "framer-motion";

const specialities = [
  "Online Booking Available",
  "Garden Lighting",
  "Consumer Unit Upgrades",
  "Downlight Installation",
  "Outdoor Power",
  "Electrical Maintenance",
];

export default function SpecialitiesSection() {
  return (
    <section className="section-padding ink-band">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-bone/60 mb-4 justify-center">
            Specialities
          </div>
          <h2 className="font-display italic text-4xl sm:text-5xl text-bone leading-tight">
            What we're known for.
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3">
          {specialities.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="border border-line-on-dark text-bone text-sm px-5 py-2.5 rounded-full hover:border-ochre hover:text-ochre transition-colors duration-300"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
