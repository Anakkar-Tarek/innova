import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

const days = [
  {
    num: "01",
    date: "26 ماي",
    title: "الشركات الناشئة والوعي المقاولاتي",
    color: "#14b8a6",
    items: [
      "النشاط الافتتاحي، قصة نجاح: مقاول محلي وآخر دولي",
      "فرص التمويل ودعم المشاريع المقاولاتية، قانون المالية ووضعية الشركات الناشئة في المغرب",
      "مشاركوا برنامج صناع التغيير، صالون المشغلين، صالون الداعمين",
      "عروض startup pitch open، عروض فنية",
    ],
  },
  {
    num: "02",
    date: "27 ماي",
    title: "الذكاء الاصطناعي وخلق فرص الشغل",
    color: "#d4a017",
    items: [
      "الذكاء الاصطناعي والمنتوج المحلي: ضرورة الابتكار ومواكبة السوق",
      "التوجيه المهني وفرص التكوين والتشغيل في الذكاء الاصطناعي",
      "مشاركوا برنامج صناع التغيير، صالون المشغلين، صالون الداعمين",
      "برنامج صناع التغيير: النهائيات",
    ],
  },
  {
    num: "03",
    date: "28 ماي",
    title: "الابتكار الاجتماعي: من أجل تنمية دامجة ومستدامة",
    color: "#f43f5e",
    items: [
      "قصة نجاح: Muhammad Yunnus — تلاوة نداء تطوان",
      "الابتكار الاجتماعي: التحديات والحلول",
      "مشاركوا برنامج صناع التغيير، صالون المشغلين، صالون الداعمين",
      "فضاء الاجتماعات عبر الحجز",
    ],
  },
];

const activities = [
  { icon: "🏛️", title: "صالون الابتكار", text: "أكثر من 40 منصة متاحة للشباب حاملي أفكار المشاريع المبتكرة والفاعلين العموميين والخواص." },
  { icon: "🎓", title: "ندوات وورشات عمل", text: "ورشات يومية حول: الذكاء الاصطناعي، المقاولة، والابتكار الاجتماعي بإشراف متخصصين دوليين." },
  { icon: "🤝", title: "فضاء الاجتماعات", text: "فضاء خاص بالحجز لإقامة اجتماعات فردية بين الزوار والشركاء والضيوف." },
  { icon: "🎤", title: "العروض الترويجية", text: "يستفيد الزوار من فرصة لتقديم عروض مختصرة لمشاريعهم داخل قاعة العروض." },
  { icon: "🏆", title: "مسابقة الابتكار الاجتماعي", text: "10 شباب يقدمون مشاريعهم أمام لجنة من الخبراء والمستثمرين. دولة الشرف: إسبانيا 🇪🇸" },
];

export default function Program() {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section className="py-28 px-6" style={{ background: "#fdf8f0" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader num="06 / البرنامج" title="البرنامج العام للمنتدى" />

        {/* Day tabs */}
        <FadeIn delay={0.1} className="mt-10">
          <div className="flex gap-3 flex-wrap mb-8">
            {days.map((d, i) => (
              <button
                key={d.num}
                onClick={() => setActiveDay(i)}
                className="px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300"
                style={
                  activeDay === i
                    ? { background: d.color, color: "#fff" }
                    : { background: "white", color: "#555", border: "1px solid #e8d5b0" }
                }
              >
                اليوم {d.num} — {d.date}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Active day card */}
        <FadeIn delay={0.15}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl overflow-hidden"
              style={{ background: "white", border: "1px solid #f0ebe0" }}
            >
              {/* Header */}
              <div
                className="p-8"
                style={{ background: `${days[activeDay].color}15`, borderBottom: `3px solid ${days[activeDay].color}` }}
              >
                <span
                  className="text-6xl font-extrabold opacity-20 block"
                  style={{ color: days[activeDay].color, fontFamily: "Playfair Display, serif" }}
                >
                  Day {days[activeDay].num}
                </span>
                <h3 className="text-2xl font-bold mt-2" style={{ color: "#1a1209" }}>
                  {days[activeDay].title}
                </h3>
              </div>

              {/* Items */}
              <div className="p-8 grid md:grid-cols-2 gap-4">
                {days[activeDay].items.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "#fdf8f0" }}>
                    <span
                      className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: days[activeDay].color }}
                    />
                    <p className="text-gray-700 text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </FadeIn>

        {/* Activities */}
        <FadeIn delay={0.2} className="mt-20">
          <h3 className="text-3xl font-bold mb-8" style={{ color: "#1a1209" }}>الأنشطة الرئيسية</h3>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {activities.map(({ icon, title, text }, i) => (
            <FadeIn key={title} delay={0.1 + i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl p-6 h-full bg-white border"
                style={{ borderColor: "#f0ebe0" }}
              >
                <div className="text-3xl mb-4">{icon}</div>
                <h4 className="font-bold text-lg mb-2" style={{ color: "#1a1209" }}>{title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
