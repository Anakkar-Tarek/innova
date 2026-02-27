import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

const stats = [
  { num: "2017", label: "سنة التأسيس" },
  { num: "+8", label: "سنوات من التجربة" },
  { num: "+50", label: "مشروع مرافق" },
];

export default function Association() {
  return (
    <section className="py-28 px-6" style={{ background: "#fdf8f0" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader num="08 / الهيئة المنظمة" title="جمعية التعاون تطوان" />

        <FadeIn delay={0.05} className="mb-2">
          <p className="text-sm text-gray-500 -mt-4">The Association Of Cooperation Tetouan</p>
        </FadeIn>

        <div className="grid md:grid-cols-[2fr_1fr] gap-12 mt-10 items-start">

          {/* Text */}
          <FadeIn delay={0.1} className="space-y-5">
            <p className="text-lg leading-[2.1] text-gray-700">
              <strong className="text-ink font-bold">نحن جمعية شبابية</strong> تؤمن بطاقة الشباب وقدرتهم على التغيير،
              تجمع شاباتٍ وشبانا يحملون قضايا اجتماعية حقيقية، وينخرطون بوعي في القضايا الراهنة والمستجدة.
              نواكب التعبيرات الشبابية الطامحة إلى الابتكار، ونفتح مساحات للتفكير والعمل المشترك.
            </p>
            <p className="text-lg leading-[2.1] text-gray-700">
              <strong className="text-ink font-bold">جمعية التعاون تطوان (A.C.T)</strong> هي منظمة غير حكومية
              تأسست سنة 2017، تسعى إلى المساهمة في بناء جيل قادر على ابتكار حلول مستدامة لمختلف التحديات
              الاجتماعية والبيئية، من خلال برامجها التكوينية وفرص التمكين والدعم لفائدة حاملي أفكار المشاريع المبتكرة.
            </p>
            <p className="text-lg leading-[2.1] text-gray-700">
              وبمبادرة من جمعية التعاون تطوان من موقعها المنظم الرئيسي، تنظم منتدى تطوان الدولي للابتكار الاجتماعي
              والمقاولة في إطار دورها كفاعل مدني راكم تجربة ميدانية منذ سنة 2017.
            </p>
          </FadeIn>

          {/* Stats */}
          <FadeIn delay={0.2} direction="right">
            <div
              className="rounded-2xl p-8 space-y-6"
              style={{ background: "linear-gradient(135deg, #1a1209, #0d2220)" }}
            >
              {stats.map(({ num, label }) => (
                <div key={label}>
                  <div
                    className="text-4xl font-extrabold"
                    style={{
                      background: "linear-gradient(135deg, #14b8a6, #d4a017)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {num}
                  </div>
                  <div className="text-sm mt-1" style={{ color: "#c8bfb0", opacity: 0.7 }}>{label}</div>
                  <div
                    className="mt-3 h-px w-full opacity-10"
                    style={{ background: "#e8d5b0" }}
                  />
                </div>
              ))}

              <div className="pt-2">
                <p className="text-xs leading-relaxed opacity-50" style={{ color: "#e8d5b0" }}>
                  منظمة غير حكومية مستقلة تعمل من مدينة تطوان، المغرب.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
