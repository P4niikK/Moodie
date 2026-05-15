"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { products } from "@/lib/products";

// Pick distinct products for the 4 floating polaroid frames
const FEATURED = [
  products[5], // inmune
  products[7], // belleza
  products[2], // enfoque
  products[8]  // longevidad
];

type PolaroidProps = {
  product: (typeof products)[number];
  className: string;
  rotate: number;
};

function Polaroid({ product, className, rotate }: PolaroidProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: rotate * 0.6 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ rotate: 0, scale: 1.04, transition: { duration: 0.4 } }}
      transition={{ duration: 0.7, ease: [0.22, 0.8, 0.36, 1] }}
      className={`absolute rounded-3xl overflow-hidden shadow-2xl ${className}`}
      style={{ background: product.bgColor }}
    >
      <Image
        src={product.background}
        alt=""
        fill
        sizes="260px"
        className="object-cover"
      />
      <div className="absolute inset-0 flex items-center justify-center p-3">
        <div className="relative w-[85%] h-[85%]">
          <Image
            src={product.pouch}
            alt={`Moodie ${product.name}`}
            fill
            sizes="220px"
            className="object-contain drop-shadow-2xl"
          />
        </div>
      </div>
      {/* Bottom label like a polaroid caption */}
      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
        <span
          className="display-xl text-base leading-none"
          style={{ color: product.textColor }}
        >
          {product.name}
        </span>
        <span
          className="text-[9px] font-bold uppercase tracking-widest opacity-80"
          style={{ color: product.textColor }}
        >
          @moodie.ar
        </span>
      </div>
    </motion.div>
  );
}

export default function InstagramBand() {
  return (
    <section className="relative bg-moodie-inmune py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-30">
        <Image
          src="/backgrounds/06-inmune.webp"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="mx-auto max-w-[1500px] px-6 lg:px-10 relative min-h-[640px]">
        {/* Polaroids scattered around */}
        <Polaroid
          product={FEATURED[0]}
          rotate={-6}
          className="hidden lg:block top-[2%] left-[3%] w-44 h-56"
        />
        <Polaroid
          product={FEATURED[1]}
          rotate={5}
          className="hidden lg:block top-[8%] right-[4%] w-48 h-60"
        />
        <Polaroid
          product={FEATURED[2]}
          rotate={7}
          className="hidden lg:block bottom-[6%] left-[8%] w-40 h-52"
        />
        <Polaroid
          product={FEATURED[3]}
          rotate={-4}
          className="hidden lg:block bottom-[4%] right-[10%] w-44 h-56"
        />

        {/* Mobile: small grid */}
        <div className="lg:hidden grid grid-cols-2 gap-4 mb-10">
          {FEATURED.map((p) => (
            <div
              key={p.slug}
              className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-xl"
              style={{ background: p.bgColor }}
            >
              <Image src={p.background} alt="" fill className="object-cover" />
              <div className="absolute inset-0 flex items-center justify-center p-3">
                <div className="relative w-[80%] h-[80%]">
                  <Image
                    src={p.pouch}
                    alt={p.name}
                    fill
                    className="object-contain drop-shadow-xl"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Center title */}
        <div className="text-center relative z-10 py-12 lg:py-24">
          <p className="text-lg font-semibold tracking-wide">@moodie.ar</p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="display-xl text-5xl md:text-7xl lg:text-8xl mt-4 leading-[0.95]"
          >
            UNA <span className="italic">DOSIS</span>
            <br />
            DE BUEN MOOD
            <br />
            EN TU FEED.
          </motion.h2>
          <a
            href="https://instagram.com/moodie.ar"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center mt-8 w-14 h-14 rounded-full bg-moodie-belleza text-white shadow-2xl hover:scale-110 transition"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
