"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiPhone, FiArrowRight } from "react-icons/fi";
import { useMagnetic } from "@/hooks/useMagnetic";

export default function CTASection() {
  const magneticRef = useMagnetic(0.3) as React.RefObject<HTMLAnchorElement>;

  return (
    <section className="section-padding bg-bone border-t border-line">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-3">
            Ready when
          </h2>
          <h2 className="font-display italic text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-8">
            you are.
          </h2>
          <p className="text-ink/60 text-lg mb-10 max-w-md mx-auto">
            Request a quote, or book your appointment online in a couple of minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              ref={magneticRef}
              href="tel:+447809254213"
              className="btn-ink btn-magnetic font-semibold text-sm uppercase tracking-[0.06em] px-9 py-4"
            >
              <FiPhone /> Call 07809 254213
            </a>
            <Link
              href="/contact"
              className="btn-outline flex items-center justify-center gap-2 font-semibold text-sm uppercase tracking-[0.06em] px-9 py-4"
            >
              Book Online <FiArrowRight />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
