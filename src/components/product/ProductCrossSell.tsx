"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { products } from "@/lib/products";

export default function ProductCrossSell({ currentSlug }: { currentSlug: string }) {
  const others = products.filter((p) => p.slug !== currentSlug);

  return (
    <section className="bg-cream pt-12 pb-24">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <p className="text-xs uppercase tracking-[0.3em] font-bold opacity-60">
          Otros moods
        </p>
        <h2 className="display-xl text-4xl md:text-6xl mt-3 mb-10">
          Sumá <span className="italic">otra fórmula</span> a tu stack.
        </h2>
      </div>

      <div
        className="relative"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)"
        }}
      >
        <motion.div
          className="flex gap-4 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        >
          {[...others, ...others].map((p, i) => (
            <Link
              href={`/producto/${p.slug}`}
              key={`${p.slug}-${i}`}
              className="relative shrink-0 w-[240px] md:w-[280px] aspect-[3/4] rounded-3xl overflow-hidden group"
              style={{ background: p.bgColor }}
            >
              <Image
                src={p.background}
                alt=""
                fill
                sizes="280px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center p-5">
                <div className="relative w-[78%] h-[80%]">
                  <Image
                    src={p.pouch}
                    alt={p.name}
                    fill
                    sizes="220px"
                    className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.4)] group-hover:-translate-y-2 transition-transform"
                  />
                </div>
              </div>
              <div className="absolute top-3 left-3">
                <p
                  className="text-[10px] font-bold tracking-[0.2em] uppercase"
                  style={{ color: p.textColor }}
                >
                  {String(p.index).padStart(2, "0")}
                </p>
                <h3
                  className="display-xl text-2xl leading-none mt-1"
                  style={{ color: p.textColor }}
                >
                  {p.name}
                </h3>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="text-[11px] font-semibold bg-white/95 text-ink px-2.5 py-1 rounded-full">
                  {p.tagline}
                </span>
                <span
                  className="text-sm font-bold"
                  style={{ color: p.textColor }}
                >
                  ${p.price.toLocaleString("es-AR")}
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
