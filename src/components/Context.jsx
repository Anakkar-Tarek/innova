import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

const cards = [
  {
    icon: "🌍",
    title: "على المستوى الدولي",
    text: "تؤكد المنظمات الدولية على أهمية تعزيز مهارات الابتكار الاجتماعي وإدماج الشباب في منظومة العمل والتعليم كركائز أساسية لتحقيق تنمية مستدامة في العقد القادم.",
    accent: "#14b8a6",
  },
  {
    icon: "🇲🇦",
    title: "على المستوى الوطني",
    text: "يتجسد التحدي الأكبر في عمق الفوارق الاقتصادية والاجتماعية. في خطاباته يؤكد جلالة الملك على ضرورة بلورة نموذج تنموي جديد يعالج التفاوتات المجالية والاجتماعية.",
    accent: "#d4a017",
  },
  {
    icon: "🏙️",
    title: "على المستوى المحلي: تطوان",
    text: "تعاني مدينة تطوان من ضعف الاستثمار وارتفاع نسب البطالة بين الشباب. وحسب دراسة 2023، فإن الإشكالات الاقتصادية والتشغيلية تتصدر هموم الشباب بنسبة 56%.",
    accent: "#f43f5e",
  },
];

export default function Context() {
  return (
    <section className="py-28 px-6" style={{ background: "#fdf8f0" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader num="03 / السياق" title="لماذا هذا المنتدى؟ ولماذا الآن؟" />

        <FadeIn delay={0.1} className="mt-6 mb-14">
          <p className="text-lg leading-[2.1] text-gray-600 max-w-3xl">
            في ظل التحولات الكبرى التي يشهدها الاقتصاد العالمي، تتسارع التحديات الاجتماعية والبيئية
            التي تؤثر على مسارات التنمية في مختلف الدول، مما يجعل الابتكار والمقاولة ضرورة حتمية.
          </p>
        </FadeIn>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map(({ icon, title, text, accent }, i) => (
            <FadeIn key={title} delay={0.1 + i * 0.12}>
              <motion.div
                whileHover={{ y: -6, boxShadow: `0 24px 60px rgba(0,0,0,0.1)` }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl p-8 h-full border bg-white"
                style={{ borderColor: "rgba(0,0,0,0.06)" }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5"
                  style={{ background: `${accent}15` }}
                >
                  {icon}
                </div>
                <div
                  className="h-0.5 w-8 rounded-full mb-4"
                  style={{ background: accent }}
                />
                <h3 className="font-bold text-xl mb-3" style={{ color: "#1a1209" }}>{title}</h3>
                <p className="text-gray-600 leading-[1.9] text-sm">{text}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Extra context */}
        <FadeIn delay={0.4} className="mt-12">
          <div
            className="rounded-2xl p-8 border-r-4"
            style={{ background: "rgba(26,18,9,0.03)", borderColor: "#f43f5e" }}
          >
            <p className="text-gray-700 leading-[2.1]">
              تعاني مدينة تطوان من مجموعة من الإكراهات البنيوية المتداخلة التي أثرت بشكل مباشر على
              ديناميتها الاقتصادية والاجتماعية، من أبرزها ضعف الاستثمار وهجرة عدد من المستثمرين
              نحو مدن أخرى. وقد ساهم هذا السياق في تعميق فقدان الثقة في المؤسسات، خاصة في صفوف الشباب،
              مع بروز آثار اجتماعية جانبية مقلقة كالهجرة غير النظامية والانحراف الاجتماعي.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
