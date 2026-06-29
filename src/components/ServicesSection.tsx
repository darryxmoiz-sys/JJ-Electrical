"use client";
import { motion } from "framer-motion";

const serviceGroups = [
  {
    n: "01",
    title: "Electrical Installations",
    items: ["Full electrical installations", "Domestic installations", "Commercial installations", "New circuits", "Power installations", "Lighting installations"],
  },
  {
    n: "02",
    title: "Electrical Maintenance",
    items: ["Routine maintenance", "Electrical upgrades", "Preventative maintenance", "Electrical servicing"],
  },
  {
    n: "03",
    title: "Electrical Testing",
    items: ["Electrical testing", "Safety testing", "Inspection services", "Fault diagnosis"],
  },
  {
    n: "04",
    title: "Electrical Repairs",
    items: ["Electrical repairs", "Fault finding", "Circuit repairs", "Emergency repairs"],
  },
  {
    n: "05",
    title: "Consumer Unit Upgrades",
    items: ["Consumer unit replacement", "Fuse board upgrades", "Distribution board upgrades", "Additional circuit installation"],
  },
  {
    n: "06",
    title: "Lighting Services",
    items: ["Garden lighting", "Outdoor lighting", "Downlight installation", "Indoor lighting", "Feature lighting"],
  },
];

export default function ServicesSection() {
  return (
    <section className="section-padding bg-bone">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rule-pair">
          {serviceGroups.map((g, i) => (
            <motion.div
              key={g.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="editorial-card grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-4 sm:gap-10 py-10"
            >
              <div className="flex sm:flex-col sm:items-start gap-3 sm:gap-2">
                <span className="spec-number text-base">{g.n}</span>
              </div>
              <div>
                <h3 className="font-display text-3xl text-ink mb-5">{g.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                  {g.items.map((item) => (
                    <a
                      key={item}
                      href="/contact"
                      className="flex items-center gap-2.5 text-ink/70 text-sm hover:text-ochre transition-colors group"
                    >
                      <span className="w-1 h-1 rounded-full bg-ochre shrink-0" />
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
