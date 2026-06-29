"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiPhone } from "react-icons/fi";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/lighting-outdoor", label: "Lighting & Outdoor" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function LogoMark() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="jj-mark text-2xl text-ink leading-none">JJ</span>
      <div className="flex flex-col">
        <span className="rule w-9 mb-1" />
        <span className="font-body text-[11px] tracking-[0.18em] uppercase text-ink/70">Electrical</span>
        <span className="rule w-9 mt-1" />
      </div>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "nav-solid border-b border-line" : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[76px] lg:h-[88px]">
            <Link href="/" aria-label="JJ Electrical home">
              <LogoMark />
            </Link>

            <nav className="hidden lg:flex items-center gap-9">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] font-medium uppercase tracking-[0.08em] transition-colors relative pb-1 ${
                    pathname === link.href ? "text-ink" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-ochre" />
                  )}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-5">
              <a
                href="tel:+447809254213"
                className="flex items-center gap-2 text-[13px] font-semibold text-ink/70 hover:text-ochre transition-colors"
              >
                <FiPhone className="text-sm" />
                07809 254213
              </a>
              <Link
                href="/contact"
                className="btn-ink btn-magnetic font-semibold text-[13px] uppercase tracking-[0.06em] px-6 py-3"
              >
                Request a Quote
              </Link>
            </div>

            <button
              className="lg:hidden text-ink p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-bone flex flex-col pt-28 px-6 pb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="flex flex-col">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="border-b border-line"
                >
                  <Link
                    href={link.href}
                    className={`block font-display italic text-3xl py-4 ${
                      pathname === link.href ? "text-ochre" : "text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-10 flex flex-col gap-3">
              <a
                href="tel:+447809254213"
                className="btn-outline flex items-center justify-center gap-2 font-semibold text-base px-6 py-4 uppercase tracking-wide text-sm"
              >
                <FiPhone /> 07809 254213
              </a>
              <Link
                href="/contact"
                className="btn-ink flex items-center justify-center gap-2 font-semibold text-base px-6 py-4 uppercase tracking-wide text-sm"
              >
                Request a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
