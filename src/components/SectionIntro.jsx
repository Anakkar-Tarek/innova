import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

export default function SectionIntro() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader num="01 / التعريف بالمنتدى" title="ما هو منتدى تطوان الدولي؟" />

        <div className="grid md:grid-cols-3 gap-12 mt-10 items-start">

          {/* Main text */}
          <FadeIn delay={0.1} className="md:col-span-2">
            <p className="text-lg leading-[2.2] text-gray-700">
              هو منتدى يروم جمع مختلف الفاعلين من رواد الأعمال، الشركات الناشئة، الخبراء،
              المؤسسات العمومية، الفاعلين الخواص، والمجتمع المدني، في فضاء تفاعلي يمتد لثلاثة أيام،
              يهدف إلى نشر الوعي المقاولاتي، دعم الابتكار الاجتماعي، واستكشاف إمكانيات الذكاء
              الاصطناعي في خلق فرص الشغل ومعالجة الإشكالات الاجتماعية والاقتصادية.
            </p>
          </FadeIn>

          {/* Big number card */}
          <FadeIn delay={0.25} direction="right">
            <div
              className="rounded-2xl p-8 text-center"
              style={{ background: "linear-gradient(135deg, #1a1209, #0d2220)" }}
            >
              <div
                className="text-7xl font-extrabold mb-2"
                style={{
                  background: "linear-gradient(135deg, #14b8a6, #f43f5e)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                3
              </div>
              <div className="text-lg font-medium" style={{ color: "#e8d5b0" }}>أيام تفاعلية</div>
              <div
                className="mt-4 h-px w-12 mx-auto opacity-30"
                style={{ background: "#14b8a6" }}
              />
              <p className="mt-4 text-sm opacity-60 leading-relaxed" style={{ color: "#e8d5b0" }}>
                تطوان، المغرب
                <br />26 — 28 ماي 2026
              </p>
            </div>
          </FadeIn>

        </div>

        {/* Feature chips */}
        <FadeIn delay={0.35} className="mt-12">
          <div className="flex flex-wrap gap-3">
            {[
              "استقطاب المستثمرين",
              "ورشات العمل",
              "تبادل الخبرات",
              "قصص النجاح",
              "المبادرات الشبابية",
              "الذكاء الاصطناعي",
            ].map((chip) => (
              <span
                key={chip}
                className="px-4 py-2 rounded-full text-sm font-medium border"
                style={{ borderColor: "rgba(20,184,166,0.3)", color: "#0d9488", background: "rgba(20,184,166,0.06)" }}
              >
                {chip}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
