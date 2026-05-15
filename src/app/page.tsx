import IntroSplash from "@/components/IntroSplash";
import BackgroundPrefetch from "@/components/BackgroundPrefetch";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import BigTypeIntro from "@/components/BigTypeIntro";
import Features from "@/components/Features";
import FlavorsTitle from "@/components/FlavorsTitle";
import ProductsGrid from "@/components/ProductsGrid";
import OnlyTheBest from "@/components/OnlyTheBest";
import Subscription from "@/components/Subscription";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import InstagramBand from "@/components/InstagramBand";
import WalkingFooter from "@/components/WalkingFooter";
import { products } from "@/lib/products";

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: products.map((p, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              item: {
                "@type": "Product",
                name: `Moodie ${p.name}`,
                description: p.longClaim,
                brand: { "@type": "Brand", name: "Moodie" },
                image: `https://moodie.com.ar${p.pouch}`,
                offers: {
                  "@type": "Offer",
                  price: p.price,
                  priceCurrency: "ARS",
                  availability: "https://schema.org/InStock",
                  url: `https://moodie.com.ar/#producto-${p.slug}`
                }
              }
            }))
          })
        }}
      />
      <IntroSplash />
      <BackgroundPrefetch />
      <Navbar />
      <Hero />
      <Marquee />
      <BigTypeIntro />
      <Features />
      <FlavorsTitle />
      <ProductsGrid />
      <OnlyTheBest />
      <Subscription />
      <Testimonials />
      <FAQ />
      <InstagramBand />
      <WalkingFooter />
    </main>
  );
}
