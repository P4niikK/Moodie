"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Truck, PiggyBank, Calendar } from "lucide-react";
import { products } from "@/lib/products";

export default function Subscription() {
  return (
    <section id="suscripcion" className="relative py-24 md:py-32 bg-moodie-mood/40 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image src="/backgrounds/10-mood.webp" alt="" fill className="object-cover opacity-40" />
      </div>

      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.3em] font-semibold opacity-60">Suscripción Moodie</p>
            <h2 className="display-xl text-5xl md:text-7xl mt-3">
              Tu mood,<br /><span className="italic">en piloto automático</span>.
            </h2>
            <p className="mt-6 text-lg leading-relaxed opacity-80 max-w-xl">
              Elegí las fórmulas que más te sirven, definí la frecuencia y olvidate.
              Te llegan a tu casa, pausás cuando quieras, cancelás en un click.
            </p>

            <ul className="mt-8 space-y-3 max-w-md">
              {[
                { i: <PiggyBank size={18} />, t: "20% off para siempre en cada envío" },
                { i: <Truck size={18} />, t: "Envío gratis a todo Argentina" },
                { i: <Calendar size={18} />, t: "Frecuencia flexible — 30, 45 o 60 días" },
                { i: <Check size={18} />, t: "Pausá o cancelá cuando quieras" }
              ].map((b) => (
                <li key={b.t} className="flex items-center gap-3 bg-white/85 backdrop-blur rounded-2xl px-4 py-3">
                  <span className="w-9 h-9 rounded-full bg-ink text-cream flex items-center justify-center">{b.i}</span>
                  <span className="font-medium">{b.t}</span>
                </li>
              ))}
            </ul>

            <a href="#productos" className="pill bg-ink text-cream mt-8">Armá tu suscripción</a>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              {[products[0], products[4], products[7], products[9]].map((p, i) => (
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -3 : 3 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  className="relative aspect-[3/4] rounded-3xl overflow-hidden"
                  style={{ background: p.bgColor }}
                >
                  <Image src={p.background} alt="" fill className="object-cover opacity-90" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-[78%] h-[80%]">
                      <Image src={p.pouch} alt={p.name} fill className="object-contain drop-shadow-xl" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="display-xl text-lg" style={{ color: p.textColor }}>{p.name}</span>
                    <span className="text-[10px] bg-ink text-cream rounded-full px-2 py-0.5 font-bold">–20%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
