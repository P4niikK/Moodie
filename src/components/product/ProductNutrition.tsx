"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";

export default function ProductNutrition({ product }: { product: Product }) {
  return (
    <section className="bg-cream pb-24">
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10 grid md:grid-cols-2 gap-10 items-start">
        {/* Photo */}
        <div
          className="relative rounded-[28px] overflow-hidden aspect-square"
          style={{ background: product.bgColor }}
        >
          <Image
            src={product.background}
            alt=""
            fill
            sizes="(max-width:768px) 100vw, 600px"
            className="object-cover opacity-95"
          />
          <div className="absolute inset-0 flex items-center justify-center p-10">
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[70%] h-[80%]"
            >
              <Image
                src={product.pouch}
                alt={product.name}
                fill
                sizes="500px"
                className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.4)]"
              />
            </motion.div>
          </div>
        </div>

        {/* Nutrition table */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] font-bold opacity-60">
            Información nutricional
          </p>
          <h2 className="display-xl text-4xl md:text-5xl mt-3">Valores diarios</h2>
          <p className="mt-3 opacity-70 text-sm">Por porción ({product.daily})</p>

          <div className="mt-8 border-t-2 border-b-2 border-ink py-2">
            <div className="grid grid-cols-12 gap-2 py-3 text-xs uppercase tracking-widest font-bold opacity-60 border-b border-ink/20">
              <div className="col-span-6">Nutriente</div>
              <div className="col-span-3 text-right">Cantidad</div>
              <div className="col-span-3 text-right">VD %</div>
            </div>
            {product.nutrition.map((n) => (
              <div
                key={n.name}
                className="grid grid-cols-12 gap-2 py-3 border-b border-ink/10 last:border-b-0 text-sm"
              >
                <div className="col-span-6 font-medium">{n.name}</div>
                <div className="col-span-3 text-right opacity-80">{n.amount}</div>
                <div className="col-span-3 text-right opacity-80">{n.dv ?? "—"}</div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs opacity-60 leading-relaxed">
            ✦ Valores diarios (VD) calculados sobre una dieta de 2.000 kcal.
            Tus valores diarios pueden variar según tu edad, sexo y necesidades
            energéticas.
          </p>
        </div>
      </div>
    </section>
  );
}
