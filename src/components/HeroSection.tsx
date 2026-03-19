"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[100svh] overflow-hidden bg-black flex items-center justify-center">
      {/* Background Image with Slow Zoom */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{
            backgroundImage: `url('/hero-image.png')`,
            backgroundPosition: 'center 20%'
          }}
        />
        {/* Cinematic Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-transparent to-black/30" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center justify-center h-full pt-32 text-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl flex flex-col items-center drop-shadow-2xl"
        >
          <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-serif text-white mb-6 leading-none tracking-tight">
            רפאל
          </h1>
          <h2 className="text-sm md:text-lg text-white/90 tracking-[0.4em] font-light leading-snug uppercase">
            פיסול בשיער • דיוק וצורה • נוכחות
          </h2>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10"
      >
        <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase" style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-16 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
