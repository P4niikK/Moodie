"use client";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";

export default function ProductDescription({ product }: { product: Product }) {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="display-xl text-5xl md:text-6xl lg:text-7xl leading-[0.95]"
        >
          ¿Qué hace <span className="italic">{product.name}</span>?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-8 text-lg md:text-xl leading-relaxed opacity-85 max-w-3xl"
        >
          {product.description}
        </motion.p>

        <div className="mt-12 flex flex-wrap gap-3">
          {product.benefits.map((b) => (
            <span
              key={b}
              className="px-4 py-2 rounded-full bg-ink text-cream text-sm font-semibold"
            >
              {b}
            </span>
          ))}
          <span className="px-4 py-2 rounded-full bg-white border-2 border-ink/10 text-sm font-semibold">
            {product.daily}
          </span>
          <span className="px-4 py-2 rounded-full bg-white border-2 border-ink/10 text-sm font-semibold">
            Sabor: {product.flavor}
          </span>
        </div>
      </div>
    </section>
  );
}
