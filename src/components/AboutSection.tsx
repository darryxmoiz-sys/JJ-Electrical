"use client";
import { motion } from "framer-motion";

const values = ["Safety", "Reliability", "Quality Workmanship", "Professional Service", "Customer Satisfaction", "Attention to Detail"];
const areas = ["Surrey", "West Sussex", "London"];
const customers = ["Homeowners", "Landlords", "Property Developers", "Builders", "Businesses", "Commercial Property Owners"];

export default function AboutSection() {
  return (
    <section className="section-padding bg-bone">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-ink/65 text-base leading-relaxed mb-4">
              JJ Electrical is an electrical contractor providing installation, maintenance,
              testing and repair services for domestic and commercial electrical installations.
            </p>
            <p className="text-ink/65 text-base leading-relaxed">
              Based at 248 High Street, Cranleigh, we serve clients across Surrey, West Sussex,
              London and the surrounding areas — delivering reliable, professional electrical
              solutions for homeowners, landlords, developers, builders and businesses alike.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-ink/60 mb-4">
              Who We Work With
            </div>
            <div className="flex flex-wrap gap-2">
              {customers.map((c) => (
                <span key={c} className="text-sm text-ink/75 border border-line px-3 py-1.5 rounded-full">
                  {c}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-16">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="font-display text-2xl text-ink mb-4">Business Values</h3>
            <div className="space-y-2">
              {values.map((v, i) => (
                <div key={v} className="flex items-center gap-3 text-ink/75 text-sm py-1.5 border-b border-line">
                  <span className="spec-number">{String(i + 1).padStart(2, "0")}</span>
                  {v}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="font-display text-2xl text-ink mb-4">Areas We Cover</h3>
            <div className="space-y-2">
              {areas.map((a, i) => (
                <div key={a} className="flex items-center gap-3 text-ink/75 text-sm py-1.5 border-b border-line">
                  <span className="spec-number">{String(i + 1).padStart(2, "0")}</span>
                  {a}
                </div>
              ))}
            </div>
            <p className="text-ink/55 text-sm mt-4">
              Based in Cranleigh, Surrey — covering the wider Surrey, West Sussex and London area.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
