"use client";

import { motion } from "framer-motion";

export default function LoveNote() {
  return (
    <section className="py-20 px-6 bg-[#FAF7F2] text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-xl mx-auto rounded-2xl border border-amber-200/60 bg-white/60 p-8 sm:p-12 shadow-sm backdrop-blur-sm"
      >
        <span className="text-2xl text-[#B8860B] mb-4 block font-serif">
          ✝
        </span>

        <h3 className="font-serif text-2xl sm:text-3xl text-stone-800 tracking-wide font-light">
          With Gratitude &amp; Grace
        </h3>

        <div className="w-12 h-px bg-[#D4AF37] mx-auto my-6" />

        <p className="font-serif italic text-stone-700 text-sm sm:text-base leading-relaxed mb-5">
          &ldquo;Therefore what God has joined together, let no one
          separate.&rdquo;
          <span className="block not-italic text-xs tracking-widest uppercase text-[#B8860B] mt-1.5">
            — Mark 10:9
          </span>
        </p>

        <p className="text-stone-600 text-sm sm:text-base leading-relaxed tracking-wide font-light">
          We give thanks to God for bringing us together and for your love,
          prayers, and blessings. Your presence would truly make our special day
          even more meaningful as we begin this new chapter in Christ.
        </p>

        <p className="mt-8 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#B8860B] font-medium">
          With love &amp; prayers, <br />
          <span className="font-serif italic capitalize text-stone-700 tracking-normal text-base sm:text-lg mt-1 inline-block">
            Go Lian Mung &amp; Gaelle Sui Hnem Iang
          </span>
        </p>
      </motion.div>
    </section>
  );
}
