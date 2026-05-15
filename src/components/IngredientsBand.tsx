"use client";
import { motion } from "framer-motion";

const ROWS = [
  ["Ashwagandha KSM-66", "Magnesio bisglicinato", "L-teanina", "Melatonina", "Pasiflora", "Vitamina C"],
  ["Lion's Mane", "Bacopa monnieri", "Ginkgo biloba", "Cafeína natural", "Guaraná", "B12"],
  ["Zinc", "Saúco", "Probióticos", "Prebióticos FOS", "Colágeno", "Biotina"],
  ["Ácido hialurónico", "Resveratrol", "CoQ10", "Affron® (azafrán)", "Rhodiola", "Vitamina D3"]
];

export default function IngredientsBand() {
  return (
    <section className="bg-ink text-cream py-20 overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-10 mb-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.3em] font-semibold opacity-60">Ingredientes</p>
            <h2 className="display-xl text-5xl md:text-7xl mt-3">
              <span className="italic">22</span> activos<br />de grado clínico.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed opacity-80">
              Cada gomita Moodie tiene activos en dosis efectivas — no trazas
              de marketing. Trabajamos con proveedores certificados y
              auditamos cada lote.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {ROWS.map((row, idx) => (
          <motion.div
            key={idx}
            initial={{ x: idx % 2 === 0 ? "-10%" : "10%" }}
            animate={{ x: idx % 2 === 0 ? "0%" : "-15%" }}
            transition={{ repeat: Infinity, repeatType: "reverse", duration: 14 + idx * 2, ease: "linear" }}
            className="flex gap-3 whitespace-nowrap"
          >
            {[...row, ...row, ...row].map((item, i) => (
              <span
                key={i}
                className="text-2xl md:text-4xl font-bold px-5 py-2 rounded-full border border-cream/30"
              >
                {item} <span className="text-moodie-energia">✦</span>
              </span>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
