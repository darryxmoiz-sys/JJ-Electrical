"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhone, FiArrowRight } from "react-icons/fi";

export default function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col gap-2.5">
          <motion.a
            href="/contact"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="btn-outline bg-bone flex items-center gap-2 text-xs font-semibold uppercase tracking-wide px-4 py-3"
          >
            Book Online <FiArrowRight className="text-xs" />
          </motion.a>
          <motion.a
            href="tel:+447809254213"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="btn-ink flex items-center gap-2 text-xs font-semibold uppercase tracking-wide px-4 py-3"
          >
            <FiPhone className="text-xs" /> Call Now
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  );
}
