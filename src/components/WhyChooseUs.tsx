"use client";
import { motion } from "framer-motion";

const reasons = [
  { n: "01", title: "Professional Electrical Contractor", desc: "Every job carried out to a professional standard, start to finish." },
  { n: "02", title: "Installation, Maintenance & Repairs", desc: "One contractor for the full lifecycle of your electrical system." },
  { n: "03", title: "Testing & Inspection Services", desc: "Thorough, properly documented testing and fault diagnosis." },
  { n: "04", title: "Domestic & Commercial Work", desc: "Homes, rental properties, developments and commercial premises." },
  { n: "05", title: "Online Booking Available", desc: "Book an appointment without needing to call during office hours." },
  { n: "06", title: "Local & Reliable Service", desc: "Based in Cranleigh, covering Surrey, West Sussex and London." },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-bone">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 max-w-xl"
        >
          <div className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-ink/60 mb-4">
            Why Choose JJ Electrical
          </div>
          <h2 className="font-display italic text-4xl sm:text-5xl text-ink leading-tight">
            Reasons to trust the work.
          </h2>
        </motion.div>

        <div className="rule-pair">
          {reasons.map((r, i) => (
            <motion.div
              key={r.n}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="editorial-card grid grid-cols-[auto_1fr] sm:grid-cols-[80px_1fr_1.4fr] gap-4 sm:gap-8 items-baseline sm:items-center"
            >
              <span className="spec-number">{r.n}</span>
              <h3 className="font-display text-xl sm:text-2xl text-ink">{r.title}</h3>
              <p className="text-ink/60 text-sm leading-relaxed sm:text-right">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
