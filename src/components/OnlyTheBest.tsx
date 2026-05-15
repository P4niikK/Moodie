"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { products } from "@/lib/products";

export default function OnlyTheBest() {
  // Duplicate the products list so the marquee loop is seamless
  const loop = [...products, ...products];

  return (
    <section className="bg-cream pt-24 pb-20 overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
          className="display-xl text-[11vw] leading-[0.85] tracking-[-0.04em] relative"
        >
          <span className="block">
            <span className="italic text-moodie-energia">DIEZ MOODS</span>
            <span className="text-ink">,</span>
          </span>
          <span className="block text-ink/85">UNA MISMA VIBRA.</span>

          {/* Sparkles */}
          {[
            { top: "10%", left: "55%", size: 18 },
            { top: "28%", right: "5%", size: 14 },
            { bottom: "18%", left: "5%", size: 16 }
          ].map((s, i) => (
            <svg
              key={i}
              style={s as any}
              className="absolute twinkle"
              width={s.size}
              height={s.size}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" />
            </svg>
          ))}
        </motion.h2>

        <p className="mt-8 text-sm md:text-base uppercase tracking-widest font-semibold opacity-70 max-w-2xl">
          Mezclalas, suscribite a las que te sirven y armá tu propio stack.
          El universo Moodie completo, en un solo carrito.
        </p>
      </div>

      {/* Infinite marquee carousel — full bleed */}
      <div
        className="mt-14 relative"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)"
        }}
      >
        <motion.div
          className="flex gap-4 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {loop.map((p, i) => (
            <motion.div
              key={`${p.slug}-${i}`}
              whileHover={{ y: -10, transition: { duration: 0.25 } }}
              className="relative shrink-0 w-[260px] md:w-[320px] aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer"
              style={{ background: p.bgColor }}
            >
              <Image
                src={p.background}
                alt=""
                fill
                sizes="320px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center p-5">
                <div className="relative w-[78%] h-[80%]">
                  <Image
                    src={p.pouch}
                    alt={`Moodie ${p.name}`}
                    fill
                    sizes="260px"
                    className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.4)]"
                  />
                </div>
              </div>
              <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                <div>
                  <p
                    className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80"
                    style={{ color: p.textColor }}
                  >
                    {String(p.index).padStart(2, "0")}
                  </p>
                  <h3
                    className="display-xl text-2xl md:text-3xl leading-none mt-1"
                    style={{ color: p.textColor }}
                  >
                    {p.name}
                  </h3>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[11px] font-semibold bg-white/95 text-ink px-3 py-1.5 rounded-full">
                  {p.tagline}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
