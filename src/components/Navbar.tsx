"use client";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, User } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/lib/products";

type MenuKey = "shop" | "learn" | null;

const LEARN_CARDS = [
  { title: "Sobre Moodie", desc: "Nuestra historia y filosofía", bg: "#7C6BFF", text: "#fff", href: "#sobre" },
  { title: "Ciencia", desc: "Activos y dosis clínicas", bg: "#FFB23B", text: "#0F0F12", href: "#ciencia" },
  { title: "FAQ", desc: "Preguntas frecuentes", bg: "#FF7AB8", text: "#0F0F12", href: "#faq" },
  { title: "Contacto", desc: "Hablanos por WhatsApp", bg: "#1F8A8A", text: "#fff", href: "#contacto" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Smooth-scroll helper that also closes the menu first
  const smoothNavigate = useCallback((hash: string) => {
    setOpenMenu(null);
    // Wait for menu close animation, then scroll
    setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 280);
  }, []);

  const isOpen = openMenu !== null;
  // Dark text in pills when menu is open (panel is white)
  const pillBg = isOpen ? "bg-white hover:bg-ink hover:text-white" : "bg-white/95 backdrop-blur hover:bg-white";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40"
      onMouseLeave={() => setOpenMenu(null)}
    >
      {/* Full-bleed white panel that grows from behind the pills when menu is open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="panel-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute inset-x-0 top-0 bg-white shadow-2xl border-b border-black/5"
            style={{ height: openMenu === "shop" ? 460 : 380 }}
          />
        )}
      </AnimatePresence>

      {/* Top bar: logo + nav pills + actions */}
      <div
        className={`relative mx-auto max-w-[1500px] flex items-center justify-between px-6 lg:px-10 transition-all duration-300 ${
          scrolled || isOpen ? "py-3" : "py-5"
        }`}
      >
        <Link
          href="/"
          aria-label="Moodie"
          className="select-none transition-colors duration-300"
          style={{ color: isOpen ? "#0F0F12" : "#FFFFFF" }}
        >
          <span className="display-xl text-3xl md:text-4xl drop-shadow-lg">
            moodie
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <button
            onMouseEnter={() => setOpenMenu("shop")}
            className={`pill border-black/5 transition ${pillBg} ${
              openMenu === "shop" ? "bg-ink text-white" : ""
            }`}
          >
            Tienda
          </button>
          <button
            onMouseEnter={() => setOpenMenu("learn")}
            className={`pill border-black/5 transition ${pillBg} ${
              openMenu === "learn" ? "bg-ink text-white" : ""
            }`}
          >
            Conocé
          </button>
          <Link
            href="#suscripcion"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={(e) => {
              e.preventDefault();
              smoothNavigate("#suscripcion");
            }}
            className={`pill border-black/5 transition ${pillBg}`}
          >
            Suscripción
          </Link>
          <button
            onMouseEnter={() => setOpenMenu(null)}
            className={`pill border-black/5 transition ${pillBg} px-3`}
          >
            ES
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Cuenta"
            onMouseEnter={() => setOpenMenu(null)}
            className={`pill border-black/5 p-3 transition ${pillBg}`}
          >
            <User size={16} />
          </button>
          <button
            aria-label="Carrito"
            onMouseEnter={() => setOpenMenu(null)}
            className={`pill border-black/5 p-3 transition relative ${pillBg}`}
          >
            <ShoppingBag size={16} />
            <span className="absolute -top-1 -right-1 bg-moodie-energia text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center text-white">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mega menu content (rendered above the white panel) */}
      <AnimatePresence>
        {openMenu === "shop" && (
          <motion.div
            key="menu-shop"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 0.8, 0.36, 1] }}
            className="relative px-6 lg:px-10 pb-6"
          >
            <div className="mx-auto max-w-[1500px]">
              <div className="grid grid-cols-5 lg:grid-cols-10 gap-3">
                {products.map((p, i) => (
                  <motion.a
                    key={p.slug}
                    href={`/producto/${p.slug}`}
                    onClick={() => setOpenMenu(null)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: i * 0.025 + 0.05,
                      duration: 0.35
                    }}
                    whileHover={{ y: -8, transition: { duration: 0.18 } }}
                    whileTap={{ y: -4, scale: 0.97 }}
                    className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer"
                    style={{ background: p.bgColor }}
                  >
                    <Image
                      src={p.background}
                      alt=""
                      fill
                      sizes="200px"
                      unoptimized
                      className="object-cover opacity-95 transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center p-2">
                      <motion.div
                        whileHover={{ rotate: -3, scale: 1.08 }}
                        transition={{ duration: 0.25 }}
                        className="relative w-[78%] h-[80%]"
                      >
                        <Image
                          src={p.pouch}
                          alt={p.name}
                          fill
                          sizes="160px"
                          unoptimized
                          className="object-contain drop-shadow-xl"
                        />
                      </motion.div>
                    </div>
                    <div className="absolute top-2 left-2 right-2 flex items-center justify-between">
                      <span
                        className="text-[10px] font-bold"
                        style={{ color: p.textColor }}
                      >
                        {String(p.index).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 text-center">
                      <p
                        className="display-xl text-base"
                        style={{ color: p.textColor }}
                      >
                        {p.name}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
              <div className="text-center mt-6">
                <motion.button
                  onClick={() => smoothNavigate("#productos")}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0, scale: 0.97 }}
                  className="pill bg-ink text-white hover:bg-ink/90 inline-flex"
                >
                  Ver todas las fórmulas →
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {openMenu === "learn" && (
          <motion.div
            key="menu-learn"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 0.8, 0.36, 1] }}
            className="relative px-6 lg:px-10 pb-8"
          >
            <div className="mx-auto max-w-[1500px] grid grid-cols-2 md:grid-cols-4 gap-4">
              {LEARN_CARDS.map((c, i) => (
                <motion.a
                  key={c.title}
                  href={c.href}
                  onClick={(e) => {
                    e.preventDefault();
                    smoothNavigate(c.href);
                  }}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 + 0.05, duration: 0.4 }}
                  whileHover={{ y: -6, transition: { duration: 0.18 } }}
                  whileTap={{ y: -3, scale: 0.97 }}
                  className="rounded-2xl p-6 min-h-[160px] flex flex-col justify-between cursor-pointer"
                  style={{ background: c.bg, color: c.text }}
                >
                  <p className="display-xl text-2xl">{c.title}</p>
                  <p className="text-sm opacity-80">{c.desc}</p>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
