import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

export default function Letter() {
  return (
    <section
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0d2220 0%, #1a1209 100%)" }}
    >
      {/* Decorative corner */}
      <div
        className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #d4a017, transparent 70%)" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeader num="10 / رسالة إلى الشركاء" title="رسالة إلى الشركاء والداعمين" light />

        <FadeIn delay={0.15} className="mt-12">
          <div
            className="rounded-2xl p-10 md:p-14 relative"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {/* Decorative quote */}
            <span
              className="absolute top-6 left-10 text-8xl font-serif select-none pointer-events-none opacity-10"
              style={{ color: "#d4a017" }}
            >
              "
            </span>

            <div className="space-y-6 relative z-10">
              <p className="text-xl leading-[2.1] font-light" style={{ color: "#e8d5b0" }}>
                إن الرهان على الابتكار ليس خيارا ظرفيا، بل استثمارا استراتيجيا في مستقبل أكثر عدالة
                واستدامة. وإن دعم الشباب ليس مجرد فعل تضامني، بل إيمان حقيقي بقدرتهم على الإبداع،
                المبادرة، وصناعة الحلول للتحديات الاجتماعية والاقتصادية التي نواجهها اليوم.
              </p>

              <p className="text-xl leading-[2.1] font-light" style={{ color: "#e8d5b0" }}>
                إن الدورة الأولى للمنتدى الدولي لتطوان للابتكار الاجتماعي والمقاولة تشكل لبنة أولى في مسار
                طويل يروم تحويل الأفكار إلى مشاريع، والطموحات إلى أثر ملموس على أرض الواقع. ومن هذا
                المنطلق، ندعوكم إلى مرافقة هذه المبادرة، والمساهمة في إنجاحها عبر دعمكم، خبرتكم، وشراكاتكم.
              </p>

              <p className="text-xl leading-[2.1] font-light" style={{ color: "#e8d5b0" }}>
                معا، يمكننا خلق فرص حقيقية، وبناء نماذج تنموية جديدة، يكون فيها الشباب فاعلا أساسيا لا مجرد مستفيد.
              </p>
            </div>

            {/* Signature */}
            <div
              className="mt-10 pt-8 flex items-center gap-5 border-t"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: "rgba(20,184,166,0.15)", border: "1px solid rgba(20,184,166,0.3)" }}
              >
                ✍️
              </div>
              <div>
                <p className="font-bold text-lg" style={{ color: "#14b8a6" }}>
                  جمعية التعاون تطوان
                </p>
                <p className="text-xs opacity-50 mt-0.5" style={{ color: "#e8d5b0" }}>
                  The Association Of Cooperation Tetouan
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
