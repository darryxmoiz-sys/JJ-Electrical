"use client";
import Link from "next/link";
import { FiPhone, FiMapPin, FiGlobe } from "react-icons/fi";
import { FaFacebook, FaTiktok } from "react-icons/fa";

const quickLinks = [
  { label: "Services", href: "/services" },
  { label: "Lighting & Outdoor", href: "/lighting-outdoor" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const areas = ["Surrey", "West Sussex", "London"];

export default function Footer() {
  return (
    <footer className="ink-band">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="jj-mark text-2xl text-bone leading-none">JJ</span>
              <div className="flex flex-col">
                <span className="rule rule-bone w-9 mb-1" />
                <span className="font-body text-[10px] tracking-[0.18em] uppercase text-bone/70">Electrical</span>
                <span className="rule rule-bone w-9 mt-1" />
              </div>
            </div>
            <p className="text-bone/55 text-sm leading-relaxed">
              Professional electrical contractor based in Cranleigh, Surrey — serving Surrey,
              West Sussex and London.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-9 h-9 border border-line-on-dark flex items-center justify-center hover:border-ochre hover:text-ochre transition-colors">
                <FaFacebook className="text-sm" />
              </a>
              <a href="#" className="w-9 h-9 border border-line-on-dark flex items-center justify-center hover:border-ochre hover:text-ochre transition-colors">
                <FaTiktok className="text-sm" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider mb-4 text-bone/50">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-bone/70 hover:text-ochre transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider mb-4 text-bone/50">Areas We Cover</h3>
            <ul className="space-y-2">
              {areas.map((a) => (
                <li key={a} className="text-bone/70 text-sm">{a}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider mb-4 text-bone/50">Get In Touch</h3>
            <div className="space-y-3 text-sm">
              <a href="tel:+447809254213" className="flex items-center gap-2 text-bone/80 hover:text-ochre transition-colors">
                <FiPhone className="text-ochre" /> 07809 254213
              </a>
              <a href="https://jjelectrical2020.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-bone/80 hover:text-ochre transition-colors">
                <FiGlobe className="text-ochre" /> jjelectrical2020.com
              </a>
              <p className="flex items-start gap-2 text-bone/55">
                <FiMapPin className="text-ochre mt-0.5 shrink-0" />
                248 High Street, Cranleigh, Surrey, GU6 8RL
              </p>
            </div>
          </div>
        </div>

        <div className="rule rule-bone w-full opacity-15 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-bone/40">
          <p>© {new Date().getFullYear()} JJ Electrical. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-bone/70 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-bone/70 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
