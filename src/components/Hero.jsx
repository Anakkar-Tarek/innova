import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* Dark layered background */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #1a1209 0%, #0d2220 50%, #1a1209 100%)" }} />

      {/* Teal glow top-right */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #14b8a6 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
      />

      {/* Coral glow bottom-left */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #f43f5e 0%, transparent 70%)", transform: "translate(-30%, 30%)" }}
      />

      {/* Arabic geometric tile pattern */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="geo" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <polygon points="40,4 76,24 76,56 40,76 4,56 4,24"
                fill="none" stroke="#e8d5b0" strokeWidth="0.8" />
              <circle cx="40" cy="40" r="10" fill="none" stroke="#e8d5b0" strokeWidth="0.5" />
              <line x1="40" y1="4" x2="40" y2="76" stroke="#e8d5b0" strokeWidth="0.3" />
              <line x1="4" y1="40" x2="76" y2="40" stroke="#e8d5b0" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geo)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Edition badge */}
        
        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-4"
          style={{ color: "#fdf8f0" }}
        >
          منتدى تطوان{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #14b8a6 0%, #f43f5e 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            الدولي
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-2xl md:text-3xl font-light mb-4"
          style={{ color: "#e8d5b0" }}
        >
          للابتكار الاجتماعي والمقاولة
        </motion.p>

        {/* Theme line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-base md:text-lg font-medium mb-14 tracking-wide"
          style={{ color: "#14b8a6" }}
        >
          الذكاء الاصطناعي، محركا للابتكار وخلق فرص الشغل
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-3 border border-teal-500/40 text-teal-400 text-xs px-5 py-2 rounded-full mb-10 tracking-[0.2em] uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          الدورة الأولى · 2026
        </motion.div>


        {/* Date strip */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.1, duration: 0.7, ease: "easeOut" }}
          className="flex items-center justify-center gap-5"
        >
          <span className="h-px w-20 opacity-50" style={{ background: "#14b8a6" }} />
          <span className="text-sm tracking-[0.15em]" style={{ color: "#fdf8f0", opacity: 0.75 }}>
            26 · 27 · 28 ماي 2026 — تطوان، المغرب
          </span>
          <span className="h-px w-20 opacity-50" style={{ background: "#f43f5e" }} />
        </motion.div>

        
        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            { num: "+2000", label: "زائر" },
            { num: "3", label: "أيام تفاعلية" },
            { num: "+10", label: "ندوات وورشات" },
            { num: "+20", label: "شراكة محلية ودولية" },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div
                className="text-3xl font-extrabold"
                style={{
                  background: "linear-gradient(135deg, #14b8a6, #f43f5e)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {num}
              </div>
              <div className="text-xs mt-1 opacity-60" style={{ color: "#e8d5b0" }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest" style={{ color: "#e8d5b0", opacity: 0.4 }}>اكتشف أكثر</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-5 h-9 border rounded-full flex items-start justify-center pt-2"
          style={{ borderColor: "rgba(20,184,166,0.4)" }}
        >
          <div className="w-1 h-2.5 rounded-full" style={{ background: "#14b8a6" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
