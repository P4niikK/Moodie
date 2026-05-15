"use client";
import { motion } from "framer-motion";
import { Star, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { getReviews, getStats } from "@/lib/reviews";

const FILTERS = [5, 4, 3, 2, 1] as const;
type Filter = (typeof FILTERS)[number] | "all";

function StarRow({
  rating,
  size = 14,
  color
}: {
  rating: number;
  size?: number;
  color?: string;
}) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.5}
          fill={i < rating ? color ?? "#FFB23B" : "transparent"}
          stroke={i < rating ? color ?? "#FFB23B" : "#0F0F1240"}
        />
      ))}
    </div>
  );
}

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

export default function ProductReviews({ product }: { product: Product }) {
  const reviews = getReviews(product.slug);
  const stats = getStats(product.slug);
  const [filter, setFilter] = useState<Filter>("all");

  if (!reviews.length) return null;

  const filtered =
    filter === "all" ? reviews : reviews.filter((r) => r.rating === filter);

  return (
    <section className="bg-cream py-20 lg:py-24" id="reviews">
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-16 items-start">
          {/* Summary card */}
          <div className="lg:col-span-1">
            <p className="text-xs uppercase tracking-[0.3em] font-bold opacity-60">
              Reseñas de clientes
            </p>
            <h2 className="display-xl text-4xl md:text-5xl mt-3 leading-[0.95]">
              ¿Qué dicen?
            </h2>

            <div
              className="mt-8 rounded-3xl p-6"
              style={{ background: product.bgColor, color: product.textColor }}
            >
              <div className="flex items-baseline gap-3">
                <span className="display-xl text-6xl">
                  {stats.average.toFixed(1)}
                </span>
                <span className="text-sm font-bold opacity-80">/ 5</span>
              </div>
              <div className="mt-2">
                <StarRow
                  rating={Math.round(stats.average)}
                  size={20}
                  color={product.textColor}
                />
              </div>
              <p className="text-xs opacity-80 mt-3">
                Basado en {stats.count} reseñas verificadas
              </p>

              <div className="mt-6 space-y-2">
                {FILTERS.map((n, i) => {
                  const c = stats.distribution[i];
                  const pct = stats.count ? (c / stats.count) * 100 : 0;
                  return (
                    <div key={n} className="flex items-center gap-3 text-xs">
                      <span className="font-bold w-3">{n}</span>
                      <Star size={12} fill="currentColor" stroke="none" />
                      <div className="flex-1 h-1.5 rounded-full bg-black/20 overflow-hidden">
                        <div
                          className="h-full bg-current opacity-80 rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="font-medium opacity-80 w-5 text-right">
                        {c}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              className="mt-5 w-full pill bg-ink text-cream hover:bg-ink/90 inline-flex justify-center"
              type="button"
            >
              Escribir una reseña
            </button>
          </div>

          {/* Reviews list */}
          <div className="lg:col-span-2">
            {/* Filter chips */}
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                onClick={() => setFilter("all")}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-full border-2 transition ${
                  filter === "all"
                    ? "bg-ink text-cream border-ink"
                    : "bg-white border-ink/15 hover:border-ink/40"
                }`}
              >
                Todas · {reviews.length}
              </button>
              {FILTERS.map((n, i) => {
                const c = stats.distribution[i];
                if (c === 0) return null;
                return (
                  <button
                    key={n}
                    onClick={() => setFilter(n)}
                    className={`text-xs font-bold px-3.5 py-1.5 rounded-full border-2 transition flex items-center gap-1 ${
                      filter === n
                        ? "bg-ink text-cream border-ink"
                        : "bg-white border-ink/15 hover:border-ink/40"
                    }`}
                  >
                    {n}{" "}
                    <Star
                      size={11}
                      fill="currentColor"
                      stroke="none"
                      style={{ color: filter === n ? "#fff" : "#FFB23B" }}
                    />{" "}
                    · {c}
                  </button>
                );
              })}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {filtered.map((r, i) => (
                <motion.div
                  key={`${r.name}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: (i % 4) * 0.06, duration: 0.5 }}
                  className="bg-white rounded-2xl p-5 shadow-[0_20px_40px_-25px_rgba(0,0,0,0.2)] flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <StarRow rating={r.rating} />
                    {r.verified && (
                      <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 inline-flex items-center gap-1">
                        <ShieldCheck size={12} /> Verificada
                      </span>
                    )}
                  </div>
                  <h3 className="display-xl text-lg leading-tight">
                    {r.title}
                  </h3>
                  <p className="text-sm leading-relaxed opacity-85">
                    &ldquo;{r.body}&rdquo;
                  </p>
                  <div className="mt-auto pt-2 border-t border-ink/10 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold">{r.name}</p>
                      <p className="opacity-60">{r.city}</p>
                    </div>
                    <p className="opacity-60">{formatDate(r.date)}</p>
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
