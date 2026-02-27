export default function Footer() {
  return (
    <footer
      className="py-12 px-6 text-center"
      style={{ background: "#0d0d08", borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Logo text */}
        <div className="mb-6">
          <p
            className="text-2xl font-bold mb-1"
            style={{
              background: "linear-gradient(135deg, #14b8a6, #f43f5e)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            منتدى تطوان الدولي
          </p>
          <p className="text-sm opacity-40" style={{ color: "#e8d5b0" }}>
            للابتكار الاجتماعي والمقاولة
          </p>
        </div>

        {/* Date + place */}
        <div
          className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full text-sm mb-8"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#c8bfb0" }}
        >
          <span>📍 تطوان، المغرب</span>
          <span className="opacity-30">|</span>
          <span>26 — 28 ماي 2026</span>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full max-w-xs mx-auto mb-6 opacity-10"
          style={{ background: "#e8d5b0" }}
        />

        <p className="text-xs opacity-30" style={{ color: "#e8d5b0" }}>
          © 2026 جمعية التعاون تطوان — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
