"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const F = [
  {
    title: "SIN BAJÓN",
    body: "Una ola suave de energía. Para arrancar sin el crash típico del café.",
    color: "#1B5E3F",
    decor: (
      <svg viewBox="0 0 200 80" className="w-32 h-12 mx-auto" fill="none">
        <path
          d="M10 50 Q 50 -10 100 40 T 190 30"
          stroke="#1B5E3F"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    title: "ACTIVOS CLÍNICOS",
    body: "Cada gomita tiene dosis efectivas respaldadas por ciencia. No marketing.",
    color: "#7C3AED",
    decor: (
      <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto" fill="none">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const r = 40;
          const x = 60 + r * Math.cos((deg * Math.PI) / 180);
          const y = 60 + r * Math.sin((deg * Math.PI) / 180);
          return <circle key={deg} cx={x} cy={y} r="10" fill="#7C3AED" />;
        })}
      </svg>
    )
  },
  {
    title: "100% NATURAL",
    body: "Saborizadas con fruta real. Sin azúcar agregada, sin colorantes artificiales.",
    color: "#FF7A3D",
    decor: (
      <svg viewBox="0 0 120 120" className="w-20 h-20 mx-auto" fill="none">
        <path
          d="M60 20 C 30 30, 30 80, 60 100 C 90 80, 90 30, 60 20Z"
          fill="#FF7A3D"
        />
        <path d="M60 20 L60 100" stroke="#fff" strokeWidth="3" />
      </svg>
    )
  },
  {
    title: "VEGANO",
    body: "Hechas con pectina de fruta. Veganas, sin gluten y aptas para todos.",
    color: "#FF4DA1",
    decor: (
      <svg viewBox="0 0 120 120" className="w-20 h-20 mx-auto" fill="none">
        <path
          d="M60 110 C 110 60, 110 10, 60 10 C 60 60, 30 80, 60 110Z"
          fill="#FF4DA1"
        />
      </svg>
    )
  }
];

export default function Features() {
  return (
    <section id="ciencia" className="relative bg-cream py-20 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {F.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ y: 30 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              style={{ rotate: i % 2 === 0 ? -1 : 1 }}
              className="bg-white rounded-[28px] p-8 flex flex-col gap-6 min-h-[360px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.2)]"
            >
              <div
                className="rounded-full px-6 py-3 text-center text-white display-xl text-xl tracking-tight"
                style={{ background: f.color }}
              >
                {f.title}
              </div>
              <p className="text-center opacity-80 leading-relaxed">
                {f.body}
              </p>
              <div className="flex-1 flex items-center justify-center mt-auto">
                {f.decor}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating pouch on right side */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="absolute -right-10 lg:right-20 top-[20%] w-32 lg:w-48 h-40 lg:h-60 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, -16, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full h-full"
          >
            <Image
              src="/products/06-inmune.webp"
              alt=""
              fill
              sizes="200px"
              className="object-contain drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
