"use client";

import { motion } from "framer-motion";

export default function BookingSection() {
  return (
    <section id="booking" className="w-full bg-[#111111] py-32 md:py-48 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Details / Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="flex flex-col h-full justify-between"
          >
            <div>
              <h2 className="text-5xl md:text-7xl font-serif text-white mb-8">הזמנה לפגישה</h2>
              <p className="text-white/60 font-light text-xl max-w-sm leading-relaxed mb-16">
                כל יצירה מתחילה בהקשבה. השאירו פרטים לתיאום פגישת היכרות והתאמה אישית בסטודיו.
              </p>
            </div>

            <div className="space-y-12">
              <div>
                <h4 className="text-white/40 uppercase tracking-widest text-xs mb-3">מיקום</h4>
                <p className="text-white/90 text-lg">רוטשילד 42, תל אביב</p>
              </div>
              <div>
                <h4 className="text-white/40 uppercase tracking-widest text-xs mb-3">שעות פעילות</h4>
                <p className="text-white/90 text-lg">ב׳–ה׳ 10:00–20:00</p>
                <p className="text-white/90 text-lg mt-1">ו׳ 09:00–15:00</p>
              </div>
              <div>
                <h4 className="text-white/40 uppercase tracking-widest text-xs mb-3">יצירת קשר</h4>
                <a href="https://wa.me/" target="_blank" rel="noreferrer" className="block text-white/90 text-lg hover:text-white transition-colors">WhatsApp</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="block text-white/90 text-lg hover:text-white transition-colors mt-2">Instagram</a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="bg-[#0a0a0a] p-10 md:p-16 border border-white/5"
          >
            <form className="flex flex-col gap-10" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2 relative group">
                <input 
                  type="text" 
                  id="name" 
                  placeholder=" "
                  className="peer w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-white transition-colors"
                />
                <label 
                  htmlFor="name" 
                  className="absolute right-0 top-3 text-white/40 text-lg transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white/70 peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs"
                >
                  שם מלא
                </label>
              </div>

              <div className="flex flex-col gap-2 relative group">
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder=" "
                  className="peer w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-white transition-colors pr-2"
                  dir="ltr"
                />
                <label 
                  htmlFor="phone" 
                  className="absolute right-0 top-3 text-white/40 text-lg transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white/70 peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs"
                >
                  טלפון
                </label>
              </div>

              <div className="flex flex-col gap-2 relative group">
                <select 
                  id="service" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white/70 focus:outline-none focus:border-white transition-colors appearance-none cursor-pointer"
                >
                  <option value="" disabled selected>סוג הטיפול המבוקש</option>
                  <option value="cut" className="bg-[#111]">גזירה פיסולית</option>
                  <option value="color" className="bg-[#111]">אלכימיה של צבע</option>
                  <option value="treatment" className="bg-[#111]">שיקום משי</option>
                  <option value="event" className="bg-[#111]">עיצוב לאירוע</option>
                  <option value="consult" className="bg-[#111]">ייעוץ תדמית</option>
                </select>
              </div>

              <div className="flex flex-col gap-2 relative group h-32">
                <textarea 
                  id="message" 
                  placeholder=" "
                  className="peer w-full h-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none"
                />
                <label 
                  htmlFor="message" 
                  className="absolute right-0 top-3 text-white/40 text-lg transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white/70 peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs"
                >
                  הודעה (אופציונלי)
                </label>
              </div>

              <button 
                type="submit" 
                className="mt-6 w-full py-5 bg-white text-black text-lg tracking-widest font-medium hover:bg-[#e0e0e0] transition-colors"
              >
                שליחת בקשה
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
