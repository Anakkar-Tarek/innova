import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "التعريف", href: "#intro" },
  { label: "السياق", href: "#context" },
  { label: "الأهداف", href: "#goals" },
  { label: "البرنامج", href: "#program" },
  { label: "دولة الشرف", href: "#spain" },
  { label: "عن الجمعية", href: "#association" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 1.8 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(13,13,8,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className="text-sm font-bold tracking-wide"
          style={{
            background: "linear-gradient(135deg, #14b8a6, #f43f5e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          منتدى تطوان 2026
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-xs tracking-wide transition-colors duration-200 hover:text-teal-400"
              style={{ color: "rgba(232,213,176,0.6)" }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white opacity-60 text-xl"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden px-6 pb-6 space-y-3"
          style={{ background: "rgba(13,13,8,0.97)" }}
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block text-sm py-2 border-b"
              style={{ color: "#c8bfb0", borderColor: "rgba(255,255,255,0.05)" }}
            >
              {label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
