import FadeIn from "./FadeIn";

export default function SectionHeader({ num, title, light = false }) {
  return (
    <FadeIn className="mb-12">
      <p className={`text-xs font-mono tracking-[0.25em] mb-2 uppercase ${light ? "text-teal-300" : "text-teal-600"}`}>
        {num}
      </p>
      <h2 className={`text-4xl md:text-5xl font-bold leading-snug ${light ? "text-sand-50" : "text-ink"}`}
          style={{ fontFamily: "'Tajawal', sans-serif" }}>
        {title}
      </h2>
      <div
        className="mt-4 h-1 w-16 rounded-full"
        style={{ background: "linear-gradient(90deg, #14b8a6, #f43f5e)" }}
      />
    </FadeIn>
  );
}
