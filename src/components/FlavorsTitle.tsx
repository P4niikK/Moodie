"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function FlavorsTitle() {
  return (
    <section className="bg-cream pt-24 pb-12 overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="display-xl text-[16vw] leading-[0.85] tracking-[-0.05em] relative"
        >
          FÓRMULAS
          {/* Sparkles */}
          <svg className="absolute top-[15%] left-[15%]" width="22" height="22" viewBox="0 0 24 24">
            <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" fill="currentColor" />
          </svg>
          <svg className="absolute top-[30%] left-[35%]" width="14" height="14" viewBox="0 0 24 24">
            <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" fill="currentColor" />
          </svg>
          <svg className="absolute top-[40%] right-[10%]" width="18" height="18" viewBox="0 0 24 24">
            <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" fill="currentColor" />
          </svg>
        </motion.h2>

        <div className="mt-8 grid md:grid-cols-2 gap-6 items-end">
          <p className="text-sm md:text-base uppercase tracking-widest font-semibold opacity-80 max-w-md">
            DIEZ FÓRMULAS, DIEZ MOODS. ACTIVOS CLÍNICOS,
            <br />
            SABORES REALES, GOMITAS QUE FUNCIONAN.
          </p>
          <div className="flex md:justify-end gap-3 items-center">
            <p className="text-sm md:text-base">Productos recomendados</p>
            <Link
              href="#productos"
              className="pill bg-ink text-cream hover:bg-ink/90"
            >
              Ver todas las fórmulas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
