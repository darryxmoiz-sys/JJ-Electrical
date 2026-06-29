"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const services = [
  { n: "01", title: "Electrical Installations", desc: "Full installations, new circuits, power and lighting — domestic and commercial." },
  { n: "02", title: "Electrical Maintenance", desc: "Routine and preventative maintenance to keep your system safe and compliant." },
  { n: "03", title: "Electrical Testing", desc: "Safety testing, inspection services and fault diagnosis, fully documented." },
  { n: "04", title: "Electrical Repairs", desc: "Fault finding, circuit repairs and emergency repairs when something goes wrong." },
  { n: "05", title: "Consumer Unit Upgrades", desc: "Consumer unit replacement, fuse board and distribution board upgrades." },
  { n: "06", title: "Lighting Services", desc: "Garden lighting, outdoor lighting, downlights and feature lighting." },
];

export default function ServicesPreview() {
  return (
    <section className="section-padding bg-bone-dim border-y border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14"
        >
          <div>
            <div className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-ink/60 mb-4">
              Core Services
            </div>
            <h2 className="font-display italic text-4xl sm:text-5xl text-ink leading-tight">
              What we do.
            </h2>
          </div>
          <Link href="/services" className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-ink hover:text-ochre transition-colors">
            All services <FiArrowUpRight />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line">
          {services.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link href="/services" className="group bg-bone-dim hover:bg-bone block p-8 h-full transition-colors duration-300">
                <div className="flex items-start justify-between mb-6">
                  <span className="spec-number">{s.n}</span>
                  <FiArrowUpRight className="text-ink/30 group-hover:text-ochre group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
                <h3 className="font-display text-2xl text-ink mb-2">{s.title}</h3>
                <p className="text-ink/60 text-sm leading-relaxed">{s.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
