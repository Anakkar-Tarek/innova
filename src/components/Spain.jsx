import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

const reasons = [
  "مكانة متقدمة في مجالات الابتكار وريادة الأعمال وخلق فرص الشغل",
  "عمق العلاقات التاريخية والجغرافية والثقافية بين المغرب وإسبانيا",
  "تجارب مهمة في الابتكار الاجتماعي ودعم الاقتصاد التضامني",
  "استثمارات في الذكاء الاصطناعي والتحول الرقمي كرافعة للتنافسية",
  "تعاون ثنائي فعال يخدم التنمية المشتركة ويعالج إشكاليات الهجرة",
];

export default function Spain() {
  return (
    <section
      className="py-28 px-6"
      style={{ background: "linear-gradient(135deg, #1a1209 0%, #0d1a2e 100%)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader num="07 / دولة الشرف" title="إسبانيا: دولة الشرف للدورة الأولى" light />

        <div className="grid md:grid-cols-[1fr_2fr] gap-12 mt-12 items-start">

          {/* Badge card */}
          <FadeIn delay={0.1} direction="left">
            <div
              className="rounded-2xl p-10 text-center"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <div className="text-7xl mb-4">🇪🇸</div>
              <div
                className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
                style={{ background: "rgba(244,63,94,0.2)", color: "#f43f5e", border: "1px solid rgba(244,63,94,0.3)" }}
              >
                دولة الشرف
              </div>
              <p className="text-sm opacity-50 mt-2" style={{ color: "#e8d5b0" }}>
                الدورة الأولى · 2026
              </p>

              <div
                className="mt-6 h-px w-full opacity-20"
                style={{ background: "#e8d5b0" }}
              />

              <p className="mt-5 text-xs leading-relaxed opacity-50" style={{ color: "#e8d5b0" }}>
                شراكة بين جمعية التعاون تطوان ومنظمة Africa Euro — ماي 2025
              </p>
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn delay={0.2} direction="right">
            <div className="space-y-5">
              <p className="text-lg leading-[2] font-light" style={{ color: "#e8d5b0" }}>
                تم اختيار إسبانيا كدولة شرف لهذه الدورة، بالنظر إلى مكانتها المتقدمة في مجالات
                الابتكار وريادة الأعمال وخلق فرص الشغل، باعتبارها رافعة أساسية للحد من ظاهرة الهجرة غير النظامية.
              </p>

              <div
                className="h-px w-full opacity-10"
                style={{ background: "#e8d5b0" }}
              />

              <p className="text-xs tracking-widest font-mono mb-4" style={{ color: "#14b8a6" }}>
                أسباب الاختيار
              </p>

              <ul className="space-y-3">
                {reasons.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "#14b8a6" }}
                    />
                    <span className="text-sm leading-relaxed" style={{ color: "#c8bfb0" }}>
                      {r}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
