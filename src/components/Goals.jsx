import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

const goals = [
  {
    num: "01",
    goal: "رفع الوعي بأهمية الابتكار الاجتماعي والمقاولة والذكاء الاصطناعي",
    accent: "#14b8a6",
    results: [
      "استقبال أكثر من 2000 زائر",
      "عقد أكثر من 6 ندوات وورشات عمل مركزة",
      "إنتاج أكثر من 10 كبسولات رقمية توعوية",
      "تنظيم مسابقة الابتكار الاجتماعي لتحفيز الشباب",
      "استقطاب جامعتين محليتين وواحدة دولية على الأقل",
    ],
  },
  {
    num: "02",
    goal: "خلق فرص استثمارية وتشغيلية لفائدة الشباب",
    accent: "#d4a017",
    results: [
      "استقطاب 5 مستثمرين على الأقل",
      "استقطاب 30 مشروع مبتكر جاهز للاستثمار",
      "تخصيص فضاء للشباب لعرض مشاريعهم وكفاءاتهم",
      "استقطاب 5 شركات دولية تعرض فرص عمل",
    ],
  },
  {
    num: "03",
    goal: "المساهمة في بناء رؤية مشتركة لتعزيز الابتكار الاجتماعي والمقاولة",
    accent: "#f43f5e",
    results: [
      "إطلاق إعلان تطوان الدولي بتوصيات للعدالة الاجتماعية",
      "توقيع أكثر من 20 شراكة محلية ودولية",
      "عقد أكثر من 100 اجتماع عمل داخل المنتدى",
    ],
  },
];

export default function Goals() {
  return (
    <section
      className="py-28 px-6"
      style={{ background: "linear-gradient(180deg, #1a1209 0%, #0d2220 100%)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader num="05 / الأهداف" title="أهداف الدورة والنتائج المنتظرة" light />

        <div className="mt-12 space-y-6">
          {goals.map(({ num, goal, accent, results }, i) => (
            <FadeIn key={num} delay={0.1 + i * 0.15}>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ background: "rgba(255,255,255,0.04)", border: `1px solid rgba(255,255,255,0.08)` }}
              >
                <div className="grid md:grid-cols-[1fr_2fr]">
                  {/* Goal side */}
                  <div
                    className="p-8 flex flex-col justify-between"
                    style={{ borderLeft: `1px solid rgba(255,255,255,0.08)`, background: `${accent}12` }}
                  >
                    <span
                      className="text-5xl font-extrabold opacity-30"
                      style={{ color: accent, fontFamily: "Playfair Display, serif" }}
                    >
                      {num}
                    </span>
                    <p className="text-lg font-bold leading-relaxed mt-4" style={{ color: "#e8d5b0" }}>
                      {goal}
                    </p>
                    <div
                      className="h-0.5 w-10 rounded-full mt-6"
                      style={{ background: accent }}
                    />
                  </div>

                  {/* Results side */}
                  <div className="p-8">
                    <p className="text-xs tracking-widest mb-5 font-mono" style={{ color: accent, opacity: 0.8 }}>
                      النتائج المنتظرة
                    </p>
                    <ul className="space-y-3">
                      {results.map((r) => (
                        <li key={r} className="flex items-start gap-3">
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: accent }}
                          />
                          <span className="text-sm leading-relaxed" style={{ color: "#c8bfb0" }}>
                            {r}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
