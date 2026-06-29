"use client";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const lighting = ["Garden lighting", "Outdoor lighting", "Downlight installation", "Indoor lighting", "Feature lighting"];
const outdoor = ["Garden power", "Outdoor sockets", "Exterior lighting", "Outdoor electrical installations"];

export default function LightingOutdoorSection() {
  return (
    <section className="section-padding bg-bone">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-ink/60 mb-4">
              Lighting Services
            </div>
            <h2 className="font-display text-4xl text-ink leading-tight mb-5">
              Light, placed
              <br />
              <span className="italic">with intention.</span>
            </h2>
            <p className="text-ink/65 text-base leading-relaxed max-w-md mb-8">
              From feature downlights to a full garden lighting scheme, we design and install
              lighting that does its job quietly — no trailing cables, no afterthought fittings.
            </p>
            <a href="/contact" className="btn-outline inline-flex items-center gap-2 font-semibold text-sm uppercase tracking-[0.06em] px-7 py-4">
              Ask About Lighting <FiArrowRight />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rule-pair"
          >
            {lighting.map((item, i) => (
              <div key={item} className="editorial-card flex items-center justify-between py-4">
                <span className="text-ink font-display text-lg">{item}</span>
                <span className="spec-number">{String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rule-pair lg:order-1 order-2"
          >
            {outdoor.map((item, i) => (
              <div key={item} className="editorial-card flex items-center justify-between py-4">
                <span className="text-ink font-display text-lg">{item}</span>
                <span className="spec-number">{String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:order-2 order-1"
          >
            <div className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-ink/60 mb-4">
              Outdoor Electrical
            </div>
            <h2 className="font-display text-4xl text-ink leading-tight mb-5">
              The garden,
              <br />
              <span className="italic">properly wired.</span>
            </h2>
            <p className="text-ink/65 text-base leading-relaxed max-w-md mb-8">
              Outdoor sockets, garden power and exterior lighting installed to the right
              IP rating, weatherproofed properly, and tested before we leave.
            </p>
            <a href="/contact" className="btn-outline inline-flex items-center gap-2 font-semibold text-sm uppercase tracking-[0.06em] px-7 py-4">
              Ask About Outdoor Power <FiArrowRight />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
