"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const RITUALS = [
  {
    id: "01",
    title: "גזירה פיסולית",
    description: "דיוק צורני והתאמה אישית למבנה הפנים, לקו הצוואר ולתנועת השיער.",
    price: "₪1500+"
  },
  {
    id: "02",
    title: "אלכימיה של צבע",
    description: "בניית עומק, אור ומרקם בצביעה מותאמת אישית בגישה אמנותית ועכשווית.",
    price: "₪2500+"
  },
  {
    id: "03",
    title: "שיקום משי",
    description: "טיפול משקם לשיער עייף או פגום, להחזרת רכות, חוזק וברק טבעי.",
    price: "₪1200+"
  },
  {
    id: "04",
    title: "עיצוב לאירוע",
    description: "בניית מראה מדויק לאירוע, לצילומים או להופעה מיוחדת — עם נוכחות בלתי נשכחת.",
    price: "₪1500+"
  },
  {
    id: "05",
    title: "ייעוץ תדמית אישי",
    description: "פגישת התאמה מלאה לבניית קו שיער אישי בהתאם לסגנון החיים, לפנים ולמטרה.",
    price: "₪900+"
  }
];

export default function ServicesSection() {
  return (
    <section id="rituals" className="relative w-full bg-[#111111] py-32 md:py-48 px-6 md:px-12 border-t border-white/5">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-serif text-white mb-6">הטקסים</h2>
        </motion.div>

        <div className="flex flex-col">
          {RITUALS.map((ritual, i) => (
            <motion.div
              key={ritual.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative flex flex-col md:flex-row md:items-center justify-between py-12 border-b border-white/10 hover:border-white/40 transition-colors cursor-pointer"
            >
              {/* Subtle hover background shift */}
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.02] transition-colors duration-500 -inset-x-6 md:-inset-x-12 px-6 md:px-12 pointer-events-none" />
              
              <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-16 w-full max-w-3xl relative z-10">
                <span className="text-white/30 font-serif text-2xl md:text-3xl">{ritual.id}</span>
                <div>
                  <h3 className="text-2xl md:text-4xl text-white font-serif mb-4 group-hover:translate-x-2 transition-transform duration-500">{ritual.title}</h3>
                  <p className="text-white/60 font-light text-lg md:text-xl leading-relaxed group-hover:text-white/80 transition-colors">
                    {ritual.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-8 mt-8 md:mt-0 relative z-10 self-start md:self-center">
                <span className="text-white/50 tracking-widest text-lg font-light">{ritual.price}</span>
                <ArrowLeft className="text-white opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" strokeWidth={1} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
