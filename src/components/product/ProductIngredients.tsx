"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Product } from "@/lib/products";

export default function ProductIngredients({ product }: { product: Product }) {
  const items = [...product.ingredientsDetail, ...product.certifications];
  const mid = Math.ceil(items.length / 2);
  const left = items.slice(0, mid);
  const right = items.slice(mid);

  return (
    <section className="bg-cream pb-20">
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] font-bold opacity-60"
        >
          Lo que tiene · Lo que no
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="display-xl text-4xl md:text-5xl mt-3 mb-10"
        >
          Ingredientes & certificaciones
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-2">
          {[left, right].map((col, ci) => (
            <ul key={ci} className="divide-y divide-ink/10">
              {col.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-4"
                >
                  <span className="text-sm md:text-base font-medium pr-4">
                    {item}
                  </span>
                  <span
                    className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ background: product.bgColor, color: product.textColor }}
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
