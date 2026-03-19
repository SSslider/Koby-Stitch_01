"use client";

import { motion } from "framer-motion";

const GALLERY_ITEMS = [
  {
    id: 1,
    image: "/gallery-1.png",
    caption: "אור ותנועה",
    className: "aspect-[4/5] object-cover w-full h-full",
    wrapperClass: "col-span-1 md:col-span-7 md:col-start-1 md:-ml-12 mt-12 md:mt-0"
  },
  {
    id: 2,
    image: "/gallery-2.png",
    caption: "קווים חדים",
    className: "aspect-square object-cover w-full h-full",
    wrapperClass: "col-span-1 md:col-span-5 md:col-start-8 md:mt-48"
  },
  {
    id: 3,
    image: "/gallery-3.png",
    caption: "ארכיטקטורה של שיער",
    className: "aspect-[16/9] object-cover w-full h-full",
    wrapperClass: "col-span-1 md:col-span-10 md:col-start-2 md:mt-24"
  }
];

export default function GallerySection() {
  return (
    <section id="gallery" className="w-full bg-[#0a0a0a] py-32 md:py-48 px-6 md:px-12">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-24 md:mb-32 flex justify-between items-end border-b border-white/10 pb-12"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-white">יצירות נבחרות</h2>
          <span className="hidden md:block text-white/40 uppercase tracking-widest text-sm">
            [ 2026 ]
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: index * 0.2 }}
              className={`group relative overflow-hidden ${item.wrapperClass}`}
            >
              <div className="overflow-hidden w-full h-full bg-neutral-900">
                <img
                  src={item.image}
                  alt={item.caption}
                  className={`scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-[0.16,1,0.3,1] grayscale contrast-125 ${item.className}`}
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-white text-lg tracking-wide">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
