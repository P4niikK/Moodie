"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import type { Product } from "@/lib/products";

export default function ProductGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const gallery = product.gallery;
  const total = gallery.length;

  const go = useCallback(
    (dir: 1 | -1) => {
      setDirection(dir);
      setIndex((p) => (p + dir + total) % total);
    },
    [total]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const current = gallery[index];

  return (
    <div className="lg:sticky lg:top-32">
      <div
        className="relative rounded-[36px] overflow-hidden aspect-square lg:aspect-[4/5]"
        style={{ background: product.bgColor }}
      >
        {/* Cross-fade between gallery photos */}
        <AnimatePresence mode="sync" initial={false} custom={direction}>
          <motion.div
            key={current.src}
            custom={direction}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 0.8, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={current.src}
              alt={`Moodie ${product.name} — ${current.label}`}
              fill
              priority={index === 0}
              sizes="(max-width:1024px) 100vw, 700px"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>

        {/* Top badge */}
        <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
          <span className="text-xs font-bold tracking-[0.25em] uppercase opacity-80 bg-white/85 text-ink rounded-full px-3 py-1.5">
            Fórmula {String(product.index).padStart(2, "0")} / 10
          </span>
        </div>

        {/* Current photo label (right) */}
        <div className="absolute top-5 right-5 z-10">
          <span className="text-xs font-bold tracking-[0.25em] uppercase bg-white/85 text-ink rounded-full px-3 py-1.5">
            {current.label}
          </span>
        </div>

        {/* Arrows */}
        <button
          onClick={() => go(-1)}
          aria-label="Foto anterior"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-ink shadow-xl flex items-center justify-center hover:scale-110 transition z-10"
        >
          <ArrowLeft size={18} />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Foto siguiente"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-ink shadow-xl flex items-center justify-center hover:scale-110 transition z-10"
        >
          <ArrowRight size={18} />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-5 left-0 right-0 z-10 flex items-center justify-center gap-1.5">
          {gallery.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`Foto ${i + 1}`}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: i === index ? 28 : 8,
                background:
                  i === index ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.5)"
              }}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="mt-3 grid grid-cols-4 gap-2">
        {gallery.map((g, i) => (
          <button
            key={g.src}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            className={`relative aspect-square rounded-2xl overflow-hidden transition border-2 ${
              i === index
                ? "border-ink scale-[0.97]"
                : "border-transparent opacity-70 hover:opacity-100"
            }`}
            style={{ background: product.bgColor }}
            aria-label={`Ver ${g.label}`}
          >
            <Image
              src={g.src}
              alt={g.label}
              fill
              sizes="120px"
              className="object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
