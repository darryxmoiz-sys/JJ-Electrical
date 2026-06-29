"use client";
import { FiMapPin } from "react-icons/fi";

export default function MapSection() {
  return (
    <section className="bg-bone border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-2 mb-4 text-ink/60 text-sm font-mono uppercase tracking-wider">
          <FiMapPin className="text-ochre" /> 248 High Street, Cranleigh, Surrey, GU6 8RL
        </div>
        <div className="h-[360px] border border-line">
          <iframe
            title="JJ Electrical location map"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=248+High+Street,+Cranleigh,+Surrey,+GU6+8RL,+United+Kingdom&output=embed"
          />
        </div>
      </div>
    </section>
  );
}
