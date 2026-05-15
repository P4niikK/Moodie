"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { products } from "@/lib/products";
import { useState } from "react";

export default function ProductsGrid() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section id="productos" className="w-full bg-cream">
      {/* Full bleed: 10 products in 2 rows of 5 columns, each column with its own colored background */}
      <div className="grid grid-cols-2 md:grid-cols-5 w-full">
        {products.map((p, idx) => (
          <motion.a
            key={p.slug}
            id={`producto-${p.slug}`}
            href={`/producto/${p.slug}`}
            onMouseEnter={() => setHover(idx)}
            onMouseLeave={() => setHover(null)}
            className="relative aspect-[3/4] md:aspect-[2/3] overflow-hidden group cursor-pointer block"
            style={{ background: p.bgColor }}
          >
            {/* Themed background */}
            <Image
              src={p.background}
              alt=""
              fill
              sizes="(max-width:768px) 50vw, 20vw"
              loading="eager"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Top label: number + name */}
            <div className="absolute top-4 left-4 right-4 flex items-start justify-between z-10">
              <div>
                <p
                  className="text-xs font-bold tracking-[0.2em] uppercase opacity-80"
                  style={{ color: p.textColor }}
                >
                  {String(p.index).padStart(2, "0")}
                </p>
                <h3
                  className="display-xl text-2xl md:text-3xl lg:text-4xl leading-none mt-1"
                  style={{ color: p.textColor }}
                >
                  {p.name}
                </h3>
              </div>
              <button
                aria-label={`Sumar ${p.name}`}
                className="bg-white text-ink rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:scale-110 transition"
              >
                <Plus size={18} />
              </button>
            </div>

            {/* Pouch in center */}
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <motion.div
                animate={{
                  y: hover === idx ? -10 : 0,
                  rotate: hover === idx ? -2 : 0
                }}
                transition={{ duration: 0.4 }}
                className="relative w-[78%] h-[78%]"
              >
                <Image
                  src={p.pouch}
                  alt={`Moodie ${p.name}`}
                  fill
                  sizes="240px"
                  priority={idx < 5}
                  loading={idx < 5 ? undefined : "eager"}
                  className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.45)]"
                />
              </motion.div>
            </div>

            {/* Bottom: tagline pill + price */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="text-[11px] font-semibold bg-white/95 text-ink px-3 py-1.5 rounded-full">
                {p.tagline}
              </span>
              <span
                className="text-sm font-bold"
                style={{ color: p.textColor }}
              >
                ${p.price.toLocaleString("es-AR")}
              </span>
            </div>

            {/* Hover CTA */}
            <motion.div
              animate={{ opacity: hover === idx ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/30 flex items-end justify-center pb-20 pointer-events-none"
            >
              <span className="bg-white text-ink rounded-full px-5 py-2 text-sm font-semibold shadow-2xl">
                Descubrir →
              </span>
            </motion.div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
