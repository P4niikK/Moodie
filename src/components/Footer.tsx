import Link from "next/link";
import { Instagram, Music2, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-cream pt-20 pb-8">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-10">
        <div className="grid md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5">
            <span className="display-xl text-6xl">moodie</span>
            <p className="mt-4 max-w-md opacity-70 text-[15px] leading-relaxed">
              Gomitas funcionales con activos clínicos. Diseñadas en Argentina
              para tu día a día. Bienestar real, sin promesas mágicas.
            </p>
            <div className="flex gap-3 mt-6">
              <a aria-label="Instagram" href="https://instagram.com/moodie.ar" className="w-11 h-11 rounded-full bg-cream/10 hover:bg-cream hover:text-ink flex items-center justify-center transition">
                <Instagram size={18} />
              </a>
              <a aria-label="TikTok" href="https://tiktok.com/@moodie.ar" className="w-11 h-11 rounded-full bg-cream/10 hover:bg-cream hover:text-ink flex items-center justify-center transition">
                <Music2 size={18} />
              </a>
              <a aria-label="WhatsApp" href="https://wa.me/5491100000000" className="w-11 h-11 rounded-full bg-cream/10 hover:bg-cream hover:text-ink flex items-center justify-center transition">
                <MessageCircle size={18} />
              </a>
              <a aria-label="Email" href="mailto:hola@moodie.com.ar" className="w-11 h-11 rounded-full bg-cream/10 hover:bg-cream hover:text-ink flex items-center justify-center transition">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-widest opacity-50 font-semibold mb-4">Tienda</p>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link href="#productos">Fórmulas</Link></li>
              <li><Link href="#suscripcion">Suscripción</Link></li>
              <li><Link href="#productos">Discovery Pack</Link></li>
              <li><Link href="#productos">Gift card</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-widest opacity-50 font-semibold mb-4">Moodie</p>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link href="#sobre">Sobre nosotros</Link></li>
              <li><Link href="#ciencia">Ciencia</Link></li>
              <li><Link href="#faq">FAQ</Link></li>
              <li><Link href="#">Trabaja con nosotros</Link></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-widest opacity-50 font-semibold mb-4">Contacto</p>
            <ul className="space-y-2 text-sm opacity-80">
              <li>hola@moodie.com.ar</li>
              <li>+54 9 11 0000-0000</li>
              <li>Buenos Aires · Argentina</li>
              <li>L–V 9 a 18hs</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-6 text-xs opacity-60">
          <p>© {year} Moodie · Suplemento dietario. ANMAT autorizado.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="#">Términos</Link>
            <Link href="#">Privacidad</Link>
            <Link href="#">Reembolsos</Link>
            <Link href="#">Cookies</Link>
          </div>
        </div>

        <p className="mt-6 text-[11px] opacity-40 max-w-3xl">
          Las afirmaciones no fueron evaluadas para diagnosticar, tratar, curar
          o prevenir enfermedades. Consultá con un profesional de la salud
          antes de usar estos productos si estás embarazada, amamantando o
          tomando medicación. Mantener fuera del alcance de los niños.
        </p>
      </div>
    </footer>
  );
}
