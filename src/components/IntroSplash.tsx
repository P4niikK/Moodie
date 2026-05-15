"use client";
import { useEffect, useState } from "react";
import { CRITICAL_IMAGES, preloadAll } from "@/lib/preload";

const LETTERS = ["M", "O", "O", "D", "I", "E"];
const LETTER_COLORS = [
  "#FF7A3D",
  "#7C6BFF",
  "#FF4DA1",
  "#2A6DF4",
  "#1F8A8A",
  "#FFB23B"
];

const MIN_DURATION = 3400;
const SETTLE_AT = 1500;
const FADE_OUT_DURATION = 700;

export default function IntroSplash() {
  const [mounted, setMounted] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const [settled, setSettled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, MIN_DURATION - elapsed);
      setTimeout(() => {
        setFadingOut(true);
        setTimeout(() => setMounted(false), FADE_OUT_DURATION);
      }, remaining);
    };

    preloadAll(CRITICAL_IMAGES, (loaded, total) => {
      setProgress(total ? loaded / total : 1);
    }).then(finish);

    // Hard cap at 7s in case preloads stall
    const hardCap = setTimeout(finish, 7000);
    const settle = setTimeout(() => setSettled(true), SETTLE_AT);

    return () => {
      clearTimeout(hardCap);
      clearTimeout(settle);
    };
  }, []);

  if (!mounted) return null;

  const sparkles = [
    { top: "16%", left: "14%", size: 24, delay: 0.4 },
    { top: "22%", right: "18%", size: 18, delay: 0.55 },
    { top: "38%", left: "8%", size: 16, delay: 0.7 },
    { top: "44%", right: "8%", size: 22, delay: 0.85 },
    { bottom: "22%", left: "20%", size: 20, delay: 1.0 },
    { bottom: "28%", right: "24%", size: 16, delay: 1.15 },
    { top: "60%", left: "50%", size: 12, delay: 0.6 }
  ];

  return (
    <div
      className={`fixed inset-0 z-[100] bg-cream overflow-hidden ${
        fadingOut ? "splash-out" : ""
      }`}
      style={{
        pointerEvents: fadingOut ? "none" : "auto"
      }}
    >
      {/* Sparkles */}
      {sparkles.map((s, i) => (
        <svg
          key={i}
          style={{ ...(s as any), animationDelay: `${s.delay}s` }}
          className="absolute splash-sparkle text-ink"
          width={s.size}
          height={s.size}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" />
        </svg>
      ))}

      {/* Center stack */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <p
          className="splash-fade text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold opacity-60 mb-4"
          style={{ animationDelay: "0.1s" }}
        >
          Gomitas funcionales
        </p>

        {/* MOODIE letters */}
        <div className="flex items-end justify-center select-none">
          {LETTERS.map((ch, i) => (
            <span
              key={i}
              className="splash-letter display-xl leading-[0.85] tracking-[-0.04em]"
              style={{
                fontSize: "clamp(80px, 16vw, 240px)",
                color: settled ? "#0F0F12" : LETTER_COLORS[i],
                transition: "color 600ms cubic-bezier(.22,.8,.36,1)",
                animationDelay: `${0.2 + i * 0.08}s`
              }}
            >
              {ch}
            </span>
          ))}
        </div>

        <p
          className="splash-fade italic text-base md:text-xl mt-6 opacity-70"
          style={{ animationDelay: "1.2s" }}
        >
          tu mood, en una gomita.
        </p>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <p
          className="splash-fade text-[10px] uppercase tracking-[0.3em] opacity-50 font-bold"
          style={{ animationDelay: "0.3s" }}
        >
          cargando · {Math.round(progress * 100)}%
        </p>
        <div className="w-56 h-[2px] bg-ink/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-ink"
            style={{
              width: `${progress * 100}%`,
              transition: "width 0.3s ease-out"
            }}
          />
        </div>
      </div>
    </div>
  );
}
