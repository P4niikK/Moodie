const ITEMS = [
  "+10 activos clínicos",
  "Sin azúcar agregada",
  "Vegano",
  "Sin gluten",
  "Hecho en Argentina",
  "Envío a todo el país",
  "Suscripción –20%",
  "ANMAT autorizado",
  "Diseño Moodie ✦"
];

export default function Marquee() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <section className="bg-ink text-cream py-5 overflow-hidden border-y border-white/10">
      <div className="marquee-track">
        {loop.map((t, i) => (
          <div
            key={i}
            className="flex items-center gap-10 px-8 text-lg md:text-xl font-semibold tracking-tight whitespace-nowrap"
          >
            <span>{t}</span>
            <span className="text-moodie-energia">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
