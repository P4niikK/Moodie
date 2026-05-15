"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function BigTypeIntro() {
  return (
    <section className="relative bg-cream pt-32 pb-20 overflow-hidden">
      {/* Top curved transition */}
      <div className="absolute -top-1 left-0 right-0 h-32 pointer-events-none">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,0 L1440,0 L1440,40 Q720,140 0,40 Z" fill="#FBF6E9" />
        </svg>
      </div>

      {/* Decorative sparkles */}
      {[
        { top: "12%", left: "8%", size: 18 },
        { top: "20%", left: "18%", size: 12 },
        { top: "14%", right: "12%", size: 16 },
        { top: "32%", right: "8%", size: 20 },
        { bottom: "40%", left: "6%", size: 14 },
        { bottom: "45%", right: "20%", size: 16 }
      ].map((s, i) => (
        <motion.div
          key={i}
          style={s as any}
          className="absolute twinkle"
          animate={{ rotate: 360 }}
          transition={{ duration: 20 + i * 3, repeat: Infinity, ease: "linear" }}
        >
          <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill="none">
            <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" fill="#0F0F12" />
          </svg>
        </motion.div>
      ))}

      <div className="mx-auto max-w-[1500px] px-6 lg:px-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="display-xl text-[14vw] leading-[0.85] tracking-[-0.04em]"
        >
          ¿MOODIE?
          <br />
          ¿<span className="italic">GOMITAS</span>?
          <br />
          <span className="text-moodie-energia">¿DE QUÉ HABLAMOS?</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 text-lg opacity-70 italic max-w-2xl mx-auto"
        >
          (vamos a decirnos las cosas claras)
        </motion.p>

        {/* Pouch rising from bottom */}
        <motion.div
          initial={{ y: 60 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1, ease: [0.22, 0.8, 0.36, 1] }}
          className="relative mx-auto mt-8 w-[260px] md:w-[320px] h-[320px] md:h-[400px]"
        >
          <Image
            src="/products/02-energia.webp"
            alt="Moodie pouch"
            fill
            sizes="340px"
            className="object-contain drop-shadow-[0_50px_50px_rgba(0,0,0,0.3)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
