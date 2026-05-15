export default function Press() {
  const items = ["LA NACIÓN", "INFOBAE", "FORBES AR", "OHLALÁ", "PARA TI", "CLARÍN"];
  return (
    <section className="py-14 bg-cream border-y border-ink/10">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <p className="text-center text-xs uppercase tracking-[0.3em] font-semibold opacity-50 mb-8">Hablan de nosotros</p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
          {items.map((p) => (
            <span key={p} className="text-xl md:text-2xl font-bold opacity-50 hover:opacity-100 transition tracking-tight">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
