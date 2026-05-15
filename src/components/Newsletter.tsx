"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="py-20 bg-moodie-energia">
      <div className="mx-auto max-w-[1100px] px-5 lg:px-10 text-center">
        <h2 className="display-xl text-5xl md:text-7xl">
          Sumate a la <span className="italic">crew</span>.
        </h2>
        <p className="mt-4 max-w-xl mx-auto opacity-80 text-[15px]">
          15% off en tu primera compra + acceso anticipado a lanzamientos.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes("@")) setSent(true);
          }}
          className="mt-8 max-w-md mx-auto flex bg-white rounded-full p-1.5"
        >
          <input
            type="email"
            required
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-transparent px-4 outline-none text-ink"
          />
          <button type="submit" className="pill bg-ink text-cream hover:bg-ink/90">
            {sent ? "¡Listo! ✦" : <>Sumarme <ArrowRight size={16} /></>}
          </button>
        </form>
      </div>
    </section>
  );
}
