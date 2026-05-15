"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import {
  Minus,
  Plus,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Waves
} from "lucide-react";
import type { Product } from "@/lib/products";
import ProductGallery from "./ProductGallery";

const ICONS = {
  wave: Waves,
  leaf: Leaf,
  shield: ShieldCheck,
  sparkles: Sparkles,
  heart: Heart
};

export default function ProductHero({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [pack, setPack] = useState<"single" | "pack3" | "pack6">("single");
  const [delivery, setDelivery] = useState<"oneshot" | "subscribe">("oneshot");
  const [frequency, setFrequency] = useState<"30" | "45" | "60">("30");

  const basePrice = useMemo(() => {
    if (pack === "pack3") return Math.round(product.price * 3 * 0.85);
    if (pack === "pack6") return Math.round(product.price * 6 * 0.75);
    return product.price;
  }, [pack, product.price]);

  const finalPrice =
    delivery === "subscribe" ? Math.round(basePrice * 0.9) : basePrice;

  return (
    <section className="relative w-full pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
      <div className="mx-auto max-w-[1500px] grid lg:grid-cols-2 gap-10 lg:gap-16 px-6 lg:px-10 items-start">
        {/* LEFT: gallery */}
        <ProductGallery product={product} />

        {/* RIGHT: info */}
        <div>
          {/* Breadcrumb */}
          <p className="text-xs uppercase tracking-[0.3em] font-semibold opacity-60 mb-3">
            <Link href="/" className="hover:opacity-100">
              Inicio
            </Link>{" "}
            ·{" "}
            <Link href="/#productos" className="hover:opacity-100">
              Fórmulas
            </Link>{" "}
            · <span>{product.name}</span>
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="display-xl text-5xl md:text-6xl lg:text-7xl leading-[0.95]"
          >
            {product.name.toUpperCase()}
          </motion.h1>
          <p className="mt-2 text-lg italic opacity-80">{product.tagline}</p>

          <div className="mt-5 flex items-baseline gap-4">
            <span className="display-xl text-3xl">
              ${finalPrice.toLocaleString("es-AR")}
            </span>
            <span className="text-sm opacity-70">{product.shortClaim}</span>
          </div>

          <p className="mt-5 leading-relaxed opacity-80 max-w-xl">
            {product.longClaim}
          </p>

          {/* Pack selector */}
          <div className="mt-7">
            <p className="text-xs uppercase tracking-widest font-bold opacity-60 mb-2">
              Pack
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "single", label: "1 bolsa", price: product.price, save: null },
                {
                  id: "pack3",
                  label: "Pack x 3",
                  price: Math.round(product.price * 3 * 0.85),
                  save: "-15%"
                },
                {
                  id: "pack6",
                  label: "Pack x 6",
                  price: Math.round(product.price * 6 * 0.75),
                  save: "-25%"
                }
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPack(p.id as typeof pack)}
                  className={`relative rounded-2xl p-3 text-left border-2 transition ${
                    pack === p.id
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/15 hover:border-ink/40 bg-white"
                  }`}
                >
                  <p className="text-xs font-bold opacity-80">{p.label}</p>
                  <p className="display-xl text-lg mt-0.5">
                    ${p.price.toLocaleString("es-AR")}
                  </p>
                  {p.save && (
                    <span className="absolute -top-2 -right-2 text-[10px] font-bold rounded-full px-2 py-0.5 bg-moodie-energia text-white">
                      {p.save}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Subscribe toggle */}
          <div className="mt-5">
            <p className="text-xs uppercase tracking-widest font-bold opacity-60 mb-2">
              Modalidad
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setDelivery("oneshot")}
                className={`rounded-2xl p-3 text-left border-2 transition ${
                  delivery === "oneshot"
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/15 hover:border-ink/40 bg-white"
                }`}
              >
                <p className="text-sm font-bold">Compra única</p>
                <p className="text-xs opacity-80 mt-0.5">Sin recurrencia</p>
              </button>
              <button
                onClick={() => setDelivery("subscribe")}
                className={`relative rounded-2xl p-3 text-left border-2 transition ${
                  delivery === "subscribe"
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/15 hover:border-ink/40 bg-white"
                }`}
              >
                <p className="text-sm font-bold">Suscripción</p>
                <p className="text-xs opacity-80 mt-0.5">Ahorrá 10% siempre</p>
                <span className="absolute -top-2 -right-2 text-[10px] font-bold rounded-full px-2 py-0.5 bg-moodie-energia text-white">
                  –10%
                </span>
              </button>
            </div>

            {/* Frequency when subscribed */}
            {delivery === "subscribe" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { id: "30", label: "Cada 30 días" },
                    { id: "45", label: "Cada 45 días" },
                    { id: "60", label: "Cada 60 días" }
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFrequency(f.id as typeof frequency)}
                      className={`rounded-xl p-2.5 text-xs font-bold border-2 transition ${
                        frequency === f.id
                          ? "border-moodie-energia bg-moodie-energia/10"
                          : "border-ink/10 hover:border-ink/30 bg-white"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Qty + Add to cart */}
          <div className="mt-6 flex flex-col sm:flex-row items-stretch gap-3">
            <div className="flex items-center justify-between bg-white border-2 border-ink/15 rounded-full px-2 py-1.5 sm:w-36">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label="Restar"
                className="w-9 h-9 rounded-full bg-ink/5 hover:bg-ink/10 flex items-center justify-center"
              >
                <Minus size={16} />
              </button>
              <span className="font-bold text-lg">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                aria-label="Sumar"
                className="w-9 h-9 rounded-full bg-ink/5 hover:bg-ink/10 flex items-center justify-center"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              className="flex-1 rounded-full py-4 text-base font-bold shadow-2xl hover:scale-[1.02] transition active:scale-[0.99]"
              style={{
                background: product.bgColor,
                color: product.textColor
              }}
            >
              {delivery === "subscribe" ? "Suscribirme" : "Sumar al carrito"} ·
              ${(finalPrice * qty).toLocaleString("es-AR")}
            </button>
          </div>
          <p className="mt-2 text-xs opacity-60">
            Envío gratis desde $45.000 · 3 cuotas sin interés · Pausá cuando
            quieras
          </p>

          {/* Pill features */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {product.pillFeatures.map((f) => {
              const Icon = ICONS[f.icon] ?? Sparkles;
              return (
                <div
                  key={f.label}
                  className="flex flex-col items-center text-center gap-2"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-cream"
                    style={{ background: product.bgColor }}
                  >
                    <Icon size={20} />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    {f.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
