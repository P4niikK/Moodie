"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const Q = [
  {
    q: "¿Las gomitas Moodie son seguras?",
    a: "Sí. Cada lote está testeado por laboratorio independiente, las fórmulas fueron diseñadas por nutricionistas y todos los ingredientes están autorizados por ANMAT. No son medicamentos, son suplementos dietarios."
  },
  {
    q: "¿En cuánto tiempo voy a sentir efecto?",
    a: "Depende de la fórmula. Las de efecto inmediato (Energía, Enfoque, Calma) las sentís el mismo día. Las de uso continuo (Belleza, Longevidad, Nootrópicos, Gut-Brain) muestran resultados a partir de las 3-6 semanas."
  },
  {
    q: "¿Puedo combinar varias fórmulas?",
    a: "Sí, están pensadas para combinarse. Lo más común: Energía + Enfoque a la mañana, Calma al mediodía, Sueño antes de dormir. Si tomás medicación, consultá con tu médico."
  },
  {
    q: "¿Tienen azúcar?",
    a: "No tienen azúcar agregada. Están endulzadas con extracto natural de fruta y pequeñas cantidades de glucosa de maíz no transgénico. Cada gomita aporta menos de 1g de azúcar."
  },
  {
    q: "¿Cuántas gomitas trae cada bolsa?",
    a: "30 gomitas, dosis para 15 días tomando 2 por día. Con la suscripción te llegan cada 30 días automáticamente y ahorrás 20%."
  },
  {
    q: "¿Hacen envíos a todo Argentina?",
    a: "Sí. Andreani, OCA y Correo Argentino. Envío gratis en compras desde $45.000. Llega a tu casa en 24-72hs según ubicación."
  },
  {
    q: "¿Aceptan tarjetas / Mercado Pago?",
    a: "Sí. Aceptamos todas las tarjetas, Mercado Pago, transferencia y MODO. Pagás en 3 cuotas sin interés."
  },
  {
    q: "¿Son veganas?",
    a: "Sí. Todas las fórmulas son 100% veganas, libres de gluten y sin gelatina animal. Usamos pectina de fruta."
  }
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 md:py-32 bg-cream">
      <div className="mx-auto max-w-[1100px] px-5 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] font-semibold opacity-50">Preguntas frecuentes</p>
          <h2 className="display-xl text-5xl md:text-7xl mt-3">
            Todo lo que <span className="italic">queremos</span> que sepas.
          </h2>
        </div>

        <div className="space-y-3">
          {Q.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="card-soft overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-lg md:text-xl pr-6">{item.q}</span>
                  <span className="shrink-0 w-9 h-9 rounded-full bg-ink text-cream flex items-center justify-center">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 0.8, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 opacity-80 text-[15px] leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
