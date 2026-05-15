"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform
} from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products } from "@/lib/products";

const SPIN_DURATION = 0.9; // seconds — full rotation
const PERSPECTIVE = 1400;

export default function Hero() {
  const [i, setI] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const product = products[i];
  const lockedRef = useRef(false);

  // === Mouse-follow tilt ===
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-1, 1], [10, -10]), {
    stiffness: 120,
    damping: 18,
    mass: 0.5
  });
  const tiltY = useSpring(useTransform(mx, [-1, 1], [-15, 15]), {
    stiffness: 120,
    damping: 18,
    mass: 0.5
  });
  const bgX = useSpring(useTransform(mx, [-1, 1], [-30, 30]), {
    stiffness: 70,
    damping: 22
  });
  const bgY = useSpring(useTransform(my, [-1, 1], [-20, 20]), {
    stiffness: 70,
    damping: 22
  });
  const shadowX = useTransform(tiltY, (v) => v * 2);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const onMouseMove = (e: React.MouseEvent) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px * 2 - 1);
    my.set(py * 2 - 1);
  };
  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // === Swap with rotation ===
  const go = useCallback((d: 1 | -1) => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    setDirection(d);
    setI((p) => (p + d + products.length) % products.length);
    setTimeout(() => {
      lockedRef.current = false;
    }, SPIN_DURATION * 1000 + 100);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <section
      ref={stageRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative w-full overflow-hidden cursor-grab active:cursor-grabbing"
      style={{ height: "100vh", minHeight: 720 }}
    >
      {/* Themed background — fades + mouse parallax */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`bg-${product.slug}`}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.04 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 0.8, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.div style={{ x: bgX, y: bgY }} className="absolute -inset-10">
            <Image
              src={product.background}
              alt=""
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none" />

      {/* Tagline pill */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 z-20 hidden md:block pointer-events-none">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`tag-${product.slug}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="bg-white/90 backdrop-blur rounded-full px-5 py-2 text-xs uppercase tracking-[0.3em] font-bold whitespace-nowrap"
          >
            {String(product.index).padStart(2, "0")} · {product.tagline}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pouch stage with 3D perspective */}
      <div
        className="relative z-10 w-full h-full flex items-center justify-center pt-12"
        style={{ perspective: PERSPECTIVE }}
      >
        {/* Mouse-tilt wrapper (always present) */}
        <motion.div
          style={{
            rotateX: tiltX,
            rotateY: tiltY,
            transformStyle: "preserve-3d"
          }}
          className="relative w-[420px] md:w-[460px] lg:w-[500px] h-[520px] md:h-[600px] lg:h-[640px] will-change-transform"
        >
          {/* Spin wrapper — swaps on product change with full Y rotation */}
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={product.slug}
              custom={direction}
              variants={{
                enter: (d: number) => ({ rotateY: d * -180, opacity: 0, scale: 0.7 }),
                center: { rotateY: 0, opacity: 1, scale: 1 },
                leave: (d: number) => ({ rotateY: d * 180, opacity: 0, scale: 0.7 })
              }}
              initial="enter"
              animate="center"
              exit="leave"
              transition={{
                duration: SPIN_DURATION,
                ease: [0.7, 0, 0.3, 1]
              }}
              style={{
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden"
              }}
              className="absolute inset-0"
            >
              {/* Idle float */}
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative w-full h-full"
              >
                <Image
                  src={product.pouch}
                  alt={`Moodie ${product.name}`}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width:768px) 80vw, 40vw"
                  className="object-contain drop-shadow-[0_60px_60px_rgba(0,0,0,0.4)] select-none pointer-events-none"
                  draggable={false}
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Ground shadow that follows the tilt */}
          <motion.div
            style={{ x: shadowX }}
            className="absolute left-1/2 -translate-x-1/2 bottom-2 w-[55%] h-6 rounded-full blur-2xl pointer-events-none"
          >
            <div className="w-full h-full bg-black/45 rounded-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom controls */}
      <div className="absolute left-0 right-0 bottom-12 z-20 flex items-center justify-center gap-6 px-6">
        <button
          onClick={() => go(-1)}
          aria-label="Anterior"
          className="w-14 h-14 rounded-full bg-white text-ink hover:bg-ink hover:text-white transition shadow-2xl flex items-center justify-center"
        >
          <ArrowLeft size={20} />
        </button>

        <AnimatePresence mode="wait" initial={false}>
          <motion.a
            key={`pill-${product.slug}`}
            href={`/producto/${product.slug}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            style={{
              background: product.bgColor,
              color: product.textColor
            }}
            className="display-xl text-2xl md:text-3xl px-10 py-4 rounded-full shadow-2xl whitespace-nowrap"
          >
            {product.name}
          </motion.a>
        </AnimatePresence>

        <button
          onClick={() => go(1)}
          aria-label="Siguiente"
          className="w-14 h-14 rounded-full bg-white text-ink hover:bg-ink hover:text-white transition shadow-2xl flex items-center justify-center"
        >
          <ArrowRight size={20} />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-3 left-0 right-0 z-20 flex items-center justify-center gap-1.5">
        {products.map((p, idx) => (
          <button
            key={p.slug}
            onClick={() => {
              if (idx === i || lockedRef.current) return;
              go(idx > i ? 1 : -1);
            }}
            aria-label={`Ir a ${p.name}`}
            className="h-1 rounded-full transition-all"
            style={{
              width: idx === i ? 28 : 8,
              background: idx === i ? "#fff" : "rgba(255,255,255,0.55)"
            }}
          />
        ))}
      </div>
    </section>
  );
}
