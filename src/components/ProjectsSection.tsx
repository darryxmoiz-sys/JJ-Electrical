"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  { title: "Landscape Garden Lighting", loc: "Cranleigh", tag: "Garden Lighting & Power", emoji: "🌿" },
  { title: "Outdoor Power Installation", loc: "Guildford", tag: "Garden Lighting & Power", emoji: "🔌" },
  { title: "Living Room Downlights", loc: "Horsham", tag: "Indoor Lighting", emoji: "💡" },
  { title: "Modern Lighting Upgrade", loc: "Dorking", tag: "Indoor Lighting", emoji: "✨" },
  { title: "4-Way Consumer Unit Replacement", loc: "Reigate", tag: "Consumer Unit Upgrade", emoji: "⚡" },
  { title: "10-Way Consumer Unit Installation", loc: "Crawley", tag: "Consumer Unit Upgrade", emoji: "🔧" },
  { title: "Electrical Board Upgrade", loc: "Woking", tag: "Consumer Unit Upgrade", emoji: "📋" },
  { title: "Feature Lighting Scheme", loc: "Haslemere", tag: "Indoor Lighting", emoji: "🕯️" },
  { title: "Exterior Lighting & Sockets", loc: "Godalming", tag: "Garden Lighting & Power", emoji: "🏡" },
];

const categories = ["All", "Garden Lighting & Power", "Indoor Lighting", "Consumer Unit Upgrade"];

export default function ProjectsSection() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.tag === active);

  return (
    <section className="section-padding bg-bone">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 mb-12 border-b border-line pb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 text-sm font-medium uppercase tracking-wide transition-all duration-200 ${
                active === cat ? "btn-ink" : "btn-outline text-ink/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line">
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-bone group"
            >
              <div className="h-44 flex items-center justify-center bg-bone-dim text-5xl">
                <span className="opacity-60 group-hover:scale-110 transition-transform duration-300">{p.emoji}</span>
              </div>
              <div className="p-6">
                <span className="font-mono text-[10px] text-ochre tracking-wider uppercase">{p.tag}</span>
                <h3 className="font-display text-xl text-ink mt-1">{p.title}</h3>
                <p className="text-ink/55 text-sm mt-0.5">{p.loc}, Surrey</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
