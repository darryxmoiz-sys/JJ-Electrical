"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMapPin, FiGlobe, FiCheck, FiSend } from "react-icons/fi";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section-padding bg-bone">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="rule-pair">
              {[
                { icon: FiPhone, label: "Phone", value: "07809 254213", href: "tel:+447809254213" },
                { icon: FiGlobe, label: "Website", value: "jjelectrical2020.com", href: "https://jjelectrical2020.com" },
                { icon: FiMapPin, label: "Address", value: "248 High Street, Cranleigh, Surrey, GU6 8RL", href: null },
              ].map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="editorial-card flex items-start gap-4 py-5">
                    <Icon className="text-ochre mt-0.5 shrink-0" />
                    <div>
                      <p className="text-ink/50 text-xs uppercase tracking-wider font-mono">{item.label}</p>
                      <p className="text-ink font-medium text-sm mt-0.5">{item.value}</p>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block hover:opacity-80 transition-opacity">{inner}</a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}
            </div>

            <div className="editorial-card !pt-8">
              <p className="font-display text-xl text-ink mb-2">Prefer to book online?</p>
              <p className="text-ink/60 text-sm leading-relaxed">
                Online booking is available — use the form, and we'll confirm a slot that works for you.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="border border-line p-7 sm:p-9">
              {submitted ? (
                <div className="text-center py-14">
                  <div className="w-14 h-14 border border-ochre rounded-full flex items-center justify-center mx-auto mb-4">
                    <FiCheck className="text-ochre text-xl" />
                  </div>
                  <h3 className="font-display text-2xl text-ink mb-2">Got it — thank you.</h3>
                  <p className="text-ink/60 text-sm">We'll be in touch to confirm.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display text-2xl text-ink mb-1">Request a Quote</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-ink/50 text-xs uppercase tracking-wider font-mono block mb-1.5">Name *</label>
                      <input
                        required type="text" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full bg-transparent border-b border-line focus:border-ochre py-2.5 text-ink placeholder-ink/30 outline-none transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-ink/50 text-xs uppercase tracking-wider font-mono block mb-1.5">Phone *</label>
                      <input
                        required type="tel" value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="07XXX XXXXXX"
                        className="w-full bg-transparent border-b border-line focus:border-ochre py-2.5 text-ink placeholder-ink/30 outline-none transition-colors text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-ink/50 text-xs uppercase tracking-wider font-mono block mb-1.5">Email *</label>
                    <input
                      required type="email" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full bg-transparent border-b border-line focus:border-ochre py-2.5 text-ink placeholder-ink/30 outline-none transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-ink/50 text-xs uppercase tracking-wider font-mono block mb-1.5">Service</label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-transparent border-b border-line focus:border-ochre py-2.5 text-ink outline-none transition-colors text-sm"
                    >
                      <option value="">Select a service...</option>
                      <option>Electrical Installations</option>
                      <option>Electrical Maintenance</option>
                      <option>Electrical Testing</option>
                      <option>Electrical Repairs</option>
                      <option>Consumer Unit Upgrade</option>
                      <option>Garden Lighting / Outdoor Power</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-ink/50 text-xs uppercase tracking-wider font-mono block mb-1.5">Message *</label>
                    <textarea
                      required rows={4} value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us a bit about the job."
                      className="w-full bg-transparent border-b border-line focus:border-ochre py-2.5 text-ink placeholder-ink/30 outline-none transition-colors text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-ink w-full flex items-center justify-center gap-2 font-semibold text-sm uppercase tracking-[0.06em] py-4"
                  >
                    <FiSend /> Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
