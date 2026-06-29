"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const projects = [
  { title: "Garden Lighting & Power", desc: "Landscape lighting and outdoor power installation.", emoji: "🌿" },
  { title: "Indoor Lighting", desc: "Living room downlight installation and modern lighting upgrades.", emoji: "💡" },
  { title: "Consumer Unit Upgrade", desc: "4-way and 10-way consumer unit replacement and board upgrades.", emoji: "⚡" },
];

export default function ProjectsPreview() {
  return (
    <section className="section-padding bg-bone">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14"
        >
          <div>
            <div className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-ink/60 mb-4">
              Recent Projects
            </div>
            <h2 className="font-display italic text-4xl sm:text-5xl text-ink leading-tight">
              A few jobs, finished.
            </h2>
          </div>
          <Link href="/projects" className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-ink hover:text-ochre transition-colors">
            View gallery <FiArrowUpRight />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-line">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-bone group"
            >
              <div className="h-52 flex items-center justify-center bg-bone-dim text-5xl">
                <span className="opacity-60 group-hover:scale-110 transition-transform duration-300">{p.emoji}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl text-ink mb-1.5">{p.title}</h3>
                <p className="text-ink/60 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
