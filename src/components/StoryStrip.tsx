"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { products } from "@/lib/products";

export default function StoryStrip() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  // Featured 4 products in the marquee strip
  const featured = [products[0], products[1], products[7], products[9]];
  return (
    <section ref={ref} id="sobre" className="relative py-24 md:py-36 overflow-hidden bg-ink text-cream">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-3xl opacity-30 bg-moodie-energia" />
        <div className="absolute top-1/3 -right-40 w-[700px] h-[700px] rounded-full blur-3xl opacity-25 bg-moodie-belleza" />
        <div className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-25 bg-moodie-enfoque" />
      </div>

      <div className="mx-auto max-w-[1500px] px-5 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.3em] font-semibold opacity-60">Nuestra historia</p>
            <h2 className="display-xl text-5xl md:text-7xl lg:text-8xl mt-3">
              Bienestar<br />que <span className="italic">funciona</span>.
            </h2>
            <p className="mt-6 text-lg leading-relaxed opacity-80 max-w-xl">
              Moodie nació en 2026 con una idea simple: si los suplementos
              funcionan, ¿por qué los tomamos tan poco? Hicimos gomitas que
              te dan ganas de tomar todos los días. Con activos clínicos
              en dosis reales, no maquillaje de marketing.
            </p>
            <p className="mt-4 text-lg leading-relaxed opacity-80 max-w-xl">
              Cada lote está testeado en laboratorio independiente. Cada fórmula
              está pensada por nutricionistas. Cada gomita está hecha en
              Argentina, con cariño, para que vivas mejor.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#productos" className="pill bg-cream text-ink hover:bg-white">Probar Moodie</a>
              <a href="#ciencia" className="pill bg-transparent text-cream border-cream/30 hover:bg-cream hover:text-ink">Ver la ciencia</a>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-[420px] md:h-[560px]">
            <motion.div style={{ x }} className="flex gap-5 absolute inset-0 items-center">
              {featured.concat(featured).map((p, idx) => (
                <div
                  key={`${p.slug}-${idx}`}
                  className="relative shrink-0 w-[260px] md:w-[340px] aspect-[3/4] rounded-3xl overflow-hidden"
                  style={{ background: p.bgColor }}
                >
                  <Image src={p.background} alt="" fill className="object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-[80%] h-[80%]">
                      <Image src={p.pouch} alt={p.name} fill className="object-contain drop-shadow-xl" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="display-xl text-xl" style={{ color: p.textColor }}>{p.name}</span>
                    <span className="text-xs bg-white/85 text-ink rounded-full px-2 py-1">{p.flavor}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
