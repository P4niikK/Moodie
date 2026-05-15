# Moodie · moodie.com.ar

Landing oficial de **Moodie** — gomitas funcionales con activos clínicos.
Inspirada en manayerbamate.com, adaptada al sistema visual y narrativa de Moodie.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (animaciones)
- next/font (Fraunces + Inter)
- SEO: metadata, Open Graph, Twitter Cards, JSON-LD (Organization, WebSite, ItemList/Product), sitemap, robots, GEO tags

## Estructura
- `/src/app/page.tsx` — composición de secciones
- `/src/app/layout.tsx` — metadata global + schema.org
- `/src/components/Hero.tsx` — carrusel principal con 10 fórmulas y fondos animados
- `/src/components/ProductsGrid.tsx` — grilla de productos con preview
- `/src/components/Features.tsx`, `StoryStrip.tsx`, `Subscription.tsx`, `Testimonials.tsx`, `FAQ.tsx`, `Newsletter.tsx`, `Footer.tsx`
- `/src/lib/products.ts` — catálogo completo de 10 productos

## Assets
- `/public/products/` — 10 pouches Moodie (renders Blender)
- `/public/backgrounds/` — 10 fondos del hero (uno por fórmula)

## Run
```bash
npm install
npm run build && npm run start          # producción (puerto 3000)
npm run dev                              # desarrollo
npx next start -p 3030                   # producción puerto 3030
```

Servidor actual: **http://localhost:3030**

## SEO + Marketing
- Metadata bilingüe (es-AR), keywords de wellness/suplementos en Argentina.
- JSON-LD: Organization, WebSite, ItemList de productos con precios ARS.
- Sitemap automático `/sitemap.xml` y `/robots.txt`.
- Open Graph + Twitter Card listos para Meta Ads / Google Ads.
- GEO tags (Argentina, Buenos Aires).
- HTML semántico, headings jerárquicos, alt text en imágenes.
- Schema.org Product con precio y stock para Google Merchant / Shopping.

## Próximos pasos (v2)
- Conectar Tienda Nube / Shopify para checkout real.
- Animar los fondos del hero (loops Lottie / video).
- Páginas individuales por producto.
- Blog y SEO content (gut-brain, sueño, etc.).
- Pixel de Meta Ads + GA4 + Google Tag Manager.
