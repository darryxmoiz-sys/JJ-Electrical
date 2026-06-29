"use client";
import { FiPhone, FiArrowRight } from "react-icons/fi";

export default function MobileCTABar() {
  return (
    <div className="mobile-cta-bar border-t border-line">
      <a href="tel:+447809254213" className="flex-1 flex items-center justify-center gap-2 bg-ink text-bone font-semibold text-sm uppercase tracking-wide py-4">
        <FiPhone /> Call Now
      </a>
      <a href="/contact" className="flex-1 flex items-center justify-center gap-2 bg-bone text-ink font-semibold text-sm uppercase tracking-wide py-4 border-l border-line">
        Book Online <FiArrowRight />
      </a>
    </div>
  );
}
