"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus } from "react-icons/fi";

const faqs = [
  { q: "Can I book online?", a: "Yes — online booking is available. Use the contact form or call us directly to arrange a time." },
  { q: "Do you work on commercial properties?", a: "Yes, we carry out installations, maintenance, testing and repairs for both domestic and commercial properties." },
  { q: "Do you do consumer unit upgrades?", a: "Yes — 4-way, 10-way and full distribution board upgrades, including additional circuit installation." },
  { q: "Can you install garden lighting?", a: "Yes, garden lighting and outdoor power installation is one of our specialities." },
  { q: "Do you provide testing and inspection?", a: "Yes — electrical testing, safety testing, inspection services and fault diagnosis." },
  { q: "Which areas do you cover?", a: "We're based in Cranleigh, Surrey, and cover Surrey, West Sussex and London." },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-bone-dim border-y border-line">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-ink/60 mb-4">
            FAQs
          </div>
          <h2 className="font-display italic text-4xl text-ink leading-tight">Questions, answered.</h2>
        </motion.div>

        <div className="rule-pair">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="editorial-card"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 text-left"
              >
                <span className="font-display text-xl text-ink">{faq.q}</span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-ochre shrink-0"
                >
                  <FiPlus />
                </motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="pt-3 text-ink/60 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
