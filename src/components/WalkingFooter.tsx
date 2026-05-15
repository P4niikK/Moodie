"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Facebook, Instagram, Mail } from "lucide-react";

export default function WalkingFooter() {
  return (
    <footer className="relative bg-cream pt-24 pb-8 overflow-hidden">
      {/* Top curve from yellow above */}
      <div className="absolute -top-1 left-0 right-0 h-32 pointer-events-none">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,80 Q720,-40 1440,80 L1440,0 L0,0 Z" fill="#FFB23B" opacity="0.7" />
        </svg>
      </div>

      {/* Big background type */}
      <div className="absolute top-1/3 left-0 right-0 text-center pointer-events-none">
        <p className="display-xl text-[14vw] opacity-10 tracking-tight">moodie</p>
      </div>

      {/* Hills (subtle line) */}
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute bottom-32 left-0 right-0 w-full h-32 pointer-events-none opacity-30">
        <path d="M0,140 Q360,40 720,120 T1440,80" stroke="#0F0F12" strokeWidth="2" fill="none" />
      </svg>

      {/* Social pills top left */}
      <div className="absolute top-12 left-6 lg:left-10 flex flex-col gap-3 z-10">
        {[
          { href: "https://facebook.com/moodie.ar", I: Facebook },
          { href: "https://instagram.com/moodie.ar", I: Instagram },
          { href: "mailto:hola@moodie.com.ar", I: Mail }
        ].map(({ href, I }, i) => (
          <a
            key={i}
            href={href}
            className="w-12 h-12 rounded-full bg-moodie-inmune text-ink flex items-center justify-center hover:scale-110 transition shadow-md"
          >
            <I size={18} />
          </a>
        ))}
      </div>

      <div className="mx-auto max-w-[1500px] px-6 lg:px-10 relative">
        {/* Walking character (CSS-illustrated little blob) */}
        <motion.div
          animate={{ x: [-20, 20, -20] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full flex items-end justify-center"
        >
          <CharacterWalker />
        </motion.div>

        {/* Cloud */}
        <motion.div
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-[20%] hidden md:block"
        >
          <svg width="180" height="80" viewBox="0 0 180 80">
            <ellipse cx="50" cy="50" rx="40" ry="22" fill="#fff" stroke="#0F0F12" strokeWidth="2" />
            <ellipse cx="100" cy="42" rx="45" ry="28" fill="#fff" stroke="#0F0F12" strokeWidth="2" />
            <ellipse cx="140" cy="50" rx="32" ry="20" fill="#fff" stroke="#0F0F12" strokeWidth="2" />
          </svg>
        </motion.div>

        {/* Tiny pouch in the distance */}
        <div className="absolute bottom-32 right-[8%] hidden md:block opacity-80">
          <svg width="50" height="80" viewBox="0 0 50 80">
            <rect x="6" y="10" width="38" height="70" rx="6" fill="#7C6BFF" stroke="#0F0F12" strokeWidth="1.5" />
            <text x="25" y="48" textAnchor="middle" fill="#fff" fontSize="11" fontFamily="serif">moodie</text>
          </svg>
        </div>
      </div>

      {/* Bottom footer info */}
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10 mt-20 pt-8 border-t border-ink/10 relative z-10">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <p className="display-xl text-4xl">moodie</p>
            <p className="mt-3 max-w-md opacity-70 text-sm leading-relaxed">
              Gomitas funcionales con activos clínicos. Diseñadas en
              Argentina para tu día a día. Bienestar real, sin promesas
              mágicas.
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-widest opacity-50 font-bold mb-3">Tienda</p>
            <ul className="space-y-1.5 text-sm opacity-80">
              <li><Link href="#productos">Fórmulas</Link></li>
              <li><Link href="#suscripcion">Suscripción</Link></li>
              <li><Link href="#productos">Discovery Pack</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-widest opacity-50 font-bold mb-3">Moodie</p>
            <ul className="space-y-1.5 text-sm opacity-80">
              <li><Link href="#ciencia">Ciencia</Link></li>
              <li><Link href="#faq">FAQ</Link></li>
              <li><Link href="#contacto">Contacto</Link></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-widest opacity-50 font-bold mb-3">Hablamos</p>
            <ul className="space-y-1.5 text-sm opacity-80">
              <li>hola@moodie.com.ar</li>
              <li>+54 9 11 0000-0000</li>
              <li>L–V 9 a 18hs · Buenos Aires</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-3 mt-10 pt-6 border-t border-ink/10 text-xs opacity-60">
          <p>© {new Date().getFullYear()} Moodie · Suplemento dietario. ANMAT autorizado.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="#">Términos</Link>
            <Link href="#">Privacidad</Link>
            <Link href="#">Reembolsos</Link>
            <Link href="#">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function CharacterWalker() {
  return (
    <svg viewBox="0 0 240 360" className="w-48 md:w-60 h-72 md:h-80">
      {/* Head */}
      <ellipse cx="120" cy="70" rx="48" ry="50" fill="#7DBEF0" stroke="#0F0F12" strokeWidth="3" />
      {/* Hair tuft */}
      <path d="M120 20 Q 110 8, 130 12 Q 140 18, 120 28" fill="#0F0F12" />
      {/* Eyes */}
      <circle cx="105" cy="75" r="3" fill="#0F0F12" />
      <circle cx="135" cy="75" r="3" fill="#0F0F12" />
      {/* Cheek */}
      <circle cx="95" cy="90" r="4" fill="#FF7AB8" />
      <circle cx="145" cy="90" r="4" fill="#FF7AB8" />
      {/* Smile */}
      <path d="M105 95 Q 120 110, 135 95" stroke="#0F0F12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Body */}
      <path
        d="M70 130 Q 70 110, 120 110 Q 170 110, 170 130 L 170 200 L 70 200 Z"
        fill="#1B1B6F"
        stroke="#0F0F12"
        strokeWidth="3"
      />
      {/* Arms */}
      <path d="M70 140 Q 40 165, 50 200" stroke="#7DBEF0" strokeWidth="22" fill="none" strokeLinecap="round" />
      <path d="M170 140 Q 200 165, 195 195" stroke="#7DBEF0" strokeWidth="22" fill="none" strokeLinecap="round" />
      {/* Pants */}
      <path
        d="M70 200 L70 280 L110 280 L120 210 L130 280 L170 280 L170 200 Z"
        fill="#FF4D5C"
        stroke="#0F0F12"
        strokeWidth="3"
      />
      {/* Shoes */}
      <ellipse cx="92" cy="290" rx="28" ry="12" fill="#1B1B6F" stroke="#0F0F12" strokeWidth="2.5" />
      <ellipse cx="148" cy="290" rx="28" ry="12" fill="#1B1B6F" stroke="#0F0F12" strokeWidth="2.5" />
    </svg>
  );
}
