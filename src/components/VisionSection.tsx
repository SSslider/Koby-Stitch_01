"use client";

import { motion } from "framer-motion";

export default function VisionSection() {
  return (
    <section id="vision" className="relative w-full bg-[#0a0a0a] py-32 md:py-48 px-6 md:px-12 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[60vh] lg:h-[80vh] w-full"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center grayscale contrast-125"
              style={{ backgroundImage: `url('/vision-image.png')` }}
            />
            {/* Floating Quote */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="absolute -bottom-10 lg:-bottom-20 -right-10 lg:-right-20 bg-[#111111] p-10 lg:p-14 border border-white/5 max-w-sm backdrop-blur-sm"
            >
              <h3 className="text-white font-serif text-2xl md:text-3xl leading-snug">
                "השיער הוא החומר, והנשמה היא הצורה"
              </h3>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="flex flex-col justify-center max-w-xl"
          >
            <span className="text-white/40 uppercase tracking-[0.2em] text-sm mb-8 block">
              המניפסט
            </span>
            <div className="space-y-8 text-white/80 font-light text-lg lg:text-xl leading-relaxed">
              <p>
                במשך שנים רפאל מגדיר מחדש את גבולות המלאכה. עבורו, השיער אינו רק מסגרת — אלא חומר חי, כזה שנע בין דיוק אדריכלי לרגש אישי. כל מראה נבנה מתוך הקשבה למבנה הפנים, לנוכחות, לאופי ולדרך שבה היופי אמור להרגיש — לא רק להיראות.
              </p>
              <p>
                פיסול שיער אצל רפאל הוא תהליך של התאמה עמוקה: קווים, נפח, מרקם, אור ותנועה. זו אינה רק תספורת או צביעה, אלא יצירה אישית שנולדת מתוך דיוק, תרבות חזותית וראייה אמנותית.
              </p>
            </div>
            
            <a href="#rituals" className="group mt-16 inline-flex items-center gap-4 text-white hover:text-white/70 transition-colors w-fit">
              <span className="uppercase tracking-widest text-sm relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white/30 group-hover:after:bg-white transition-colors pb-1">
                גלו את הטקסים
              </span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
