import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

export default function RoyalQuote() {
  return (
    <section
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1a1209 0%, #0d2220 100%)" }}
    >
      {/* Subtle background accent */}
      <div
        className="absolute top-0 left-0 w-96 h-96 opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #d4a017, transparent 70%)" }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeader num="02 / السياق والمرجعية" title="كلمة ملكية سامية" light />

        <FadeIn delay={0.2} className="mt-12">
          <div className="relative">
            {/* Giant quote mark */}
            <span
              className="absolute -top-8 right-0 text-[10rem] font-serif leading-none select-none pointer-events-none"
              style={{
                background: "linear-gradient(135deg, #d4a017, #f43f5e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                opacity: 0.3,
              }}
            >
              "
            </span>

            {/* Quote border */}
            <div
              className="border-r-4 pr-8 space-y-5"
              style={{ borderColor: "#d4a017" }}
            >
              <p className="text-xl md:text-2xl leading-[2] font-light" style={{ color: "#e8d5b0" }}>
                إن الابتكار يساهم في مواكبة التنمية الاجتماعية، وتحسين الظروف المعيشية على أرض الواقع.
                ومن البديهي أن الابتكار لا ينبغي أن يقتصر على الأغنياء والطبقات الميسورة فقط، إذ يتعين
                على المقاولين أن يولوا نفس القدر من الاهتمام للمستهلكين من ذوي الدخل المنخفض، من خلال
                توفير منتجات وخدمات ملائمة وذات مردودية.
              </p>
              <p className="text-xl md:text-2xl leading-[2] font-light" style={{ color: "#e8d5b0" }}>
                وتتجلى الجدية كذلك، في مجال الإبداع والابتكار، الذي يتميز به الشباب المغربي، في مختلف المجالات.
              </p>
            </div>

            {/* Attribution */}
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                   style={{ background: "rgba(212,160,23,0.15)", border: "1px solid rgba(212,160,23,0.3)" }}>
                👑
              </div>
              <div>
                <p className="font-bold text-lg" style={{ color: "#d4a017" }}>
                  صاحب الجلالة الملك محمد السادس
                </p>
                <p className="text-xs opacity-50 mt-0.5" style={{ color: "#e8d5b0" }}>
                  خطاب عيد العرش، الذكرى الرابعة والعشرين
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
