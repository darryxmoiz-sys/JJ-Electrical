"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiPhone, FiArrowRight } from "react-icons/fi";
import { useMagnetic } from "@/hooks/useMagnetic";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["-0.01em", "0.08em"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const magneticRef = useMagnetic(0.3) as React.RefObject<HTMLAnchorElement>;

  return (
    <section ref={ref} className="relative pt-36 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-bone hairline-grid">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow-rule font-mono text-[11px] tracking-[0.15em] uppercase text-ink/60 mb-8"
        >
          Cranleigh, Surrey · Est. Electrical Contractor
        </motion.div>

        {/* Kinetic headline */}
        <motion.h1
          style={{ letterSpacing, opacity, y }}
          className="font-display font-normal text-[3rem] sm:text-[4.5rem] lg:text-[6rem] leading-[0.98] text-ink mb-3"
        >
          Electrical work,
        </motion.h1>
        <motion.h1
          style={{ opacity, y }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display italic font-normal text-[3rem] sm:text-[4.5rem] lg:text-[6rem] leading-[0.98] text-ink mb-10"
        >
          done right.
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-end">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg text-ink/65 max-w-md leading-relaxed"
          >
            JJ Electrical is a professional electrical contractor serving Surrey, West Sussex
            and London — installations, maintenance, testing and repairs, carried out properly,
            every time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <a
              ref={magneticRef}
              href="tel:+447809254213"
              className="btn-ink btn-magnetic font-semibold text-sm uppercase tracking-[0.06em] px-7 py-4"
            >
              <FiPhone /> Call Now
            </a>
            <a
              href="/contact"
              className="btn-outline flex items-center justify-center gap-2 font-semibold text-sm uppercase tracking-[0.06em] px-7 py-4"
            >
              Book Online <FiArrowRight />
            </a>
          </motion.div>
        </div>

        {/* Drawing rule line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
          className="rule w-full mt-16 origin-left"
        />

        <div className="flex flex-wrap gap-x-8 gap-y-2 mt-6 text-xs font-mono uppercase tracking-wider text-ink/50">
          <span>Domestic &amp; Commercial</span>
          <span className="text-ochre">/</span>
          <span>Surrey · West Sussex · London</span>
          <span className="text-ochre">/</span>
          <span>Online Booking Available</span>
        </div>
      </div>
    </section>
  );
}
