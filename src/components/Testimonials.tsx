"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const T = [
  {
    name: "Sofía R.",
    location: "Palermo, CABA",
    product: "Sueño",
    quote:
      "Tomo una antes de dormir y a la mañana me despierto sin esa pesadez horrible del clonazepam. Las recomendé a 5 personas ya."
  },
  {
    name: "Tomás M.",
    location: "Córdoba",
    product: "Enfoque",
    quote:
      "Trabajo en programación 8hs por día. Cambié los 4 cafés por 2 Moodie Enfoque y rindo igual o mejor, sin la ansiedad."
  },
  {
    name: "Valentina K.",
    location: "Mar del Plata",
    product: "Calma",
    quote:
      "Era escéptica con las gomitas, pero la ashwagandha en dosis reales se siente. Mi presentación de tesis fue otra historia."
  },
  {
    name: "Mateo F.",
    location: "Rosario",
    product: "Energía",
    quote:
      "El sabor naranja maracuyá es brutal. Las llevo al gym y entrenan con vos. Probé varias marcas, estas son top."
  },
  {
    name: "Camila B.",
    location: "Mendoza",
    product: "Belleza",
    quote:
      "A los 3 meses noté la piel diferente. Las uñas crecen rápido, el pelo brilla. Sigo suscripta hace medio año."
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-cream overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] font-semibold opacity-50">+1.200 reseñas</p>
          <h2 className="display-xl text-5xl md:text-7xl mt-3">
            La <span className="italic">comunidad</span> Moodie.
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} fill="#FFB23B" stroke="#FFB23B" />
            ))}
            <span className="ml-2 font-semibold">4.9 / 5</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {T.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.55 }}
              className="card-soft p-6 flex flex-col gap-4"
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={14} fill="#FFB23B" stroke="#FFB23B" />
                ))}
              </div>
              <p className="text-[15px] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center justify-between pt-2 border-t border-ink/10">
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs opacity-60">{t.location}</p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-ink text-cream font-medium">
                  {t.product}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
