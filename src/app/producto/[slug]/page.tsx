import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import Navbar from "@/components/Navbar";
import BackgroundPrefetch from "@/components/BackgroundPrefetch";
import WalkingFooter from "@/components/WalkingFooter";
import ProductHero from "@/components/product/ProductHero";
import ProductDescription from "@/components/product/ProductDescription";
import ProductIngredients from "@/components/product/ProductIngredients";
import ProductNutrition from "@/components/product/ProductNutrition";
import ProductCrossSell from "@/components/product/ProductCrossSell";
import ProductReviews from "@/components/product/ProductReviews";
import { getReviews, getStats } from "@/lib/reviews";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Params }
): Promise<Metadata> {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) return { title: "Producto no encontrado" };
  return {
    title: `Moodie ${p.name} · ${p.tagline}`,
    description: p.longClaim,
    alternates: { canonical: `https://moodie.com.ar/producto/${p.slug}` },
    openGraph: {
      title: `Moodie ${p.name}`,
      description: p.longClaim,
      url: `https://moodie.com.ar/producto/${p.slug}`,
      images: [
        {
          url: p.pouch,
          width: 1000,
          height: 1250,
          alt: `Moodie ${p.name} gomitas funcionales`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: `Moodie ${p.name}`,
      description: p.shortClaim,
      images: [p.pouch]
    }
  };
}

export default function ProductPage({ params }: { params: Params }) {
  const product = products.find((x) => x.slug === params.slug);
  if (!product) notFound();
  const reviews = getReviews(product.slug);
  const stats = getStats(product.slug);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: `Moodie ${product.name}`,
            description: product.description,
            brand: { "@type": "Brand", name: "Moodie" },
            image: `https://moodie.com.ar${product.pouch}`,
            sku: `MOODIE-${product.slug.toUpperCase()}`,
            offers: {
              "@type": "Offer",
              price: product.price,
              priceCurrency: "ARS",
              availability: "https://schema.org/InStock",
              url: `https://moodie.com.ar/producto/${product.slug}`,
              seller: { "@type": "Organization", name: "Moodie" }
            },
            aggregateRating: stats.count
              ? {
                  "@type": "AggregateRating",
                  ratingValue: stats.average.toFixed(1),
                  reviewCount: String(stats.count)
                }
              : undefined,
            review: reviews.map((r) => ({
              "@type": "Review",
              author: { "@type": "Person", name: r.name },
              datePublished: r.date,
              name: r.title,
              reviewBody: r.body,
              reviewRating: {
                "@type": "Rating",
                ratingValue: r.rating,
                bestRating: 5,
                worstRating: 1
              }
            }))
          })
        }}
      />
      <BackgroundPrefetch />
      <Navbar />
      <ProductHero product={product} />
      <ProductDescription product={product} />
      <ProductIngredients product={product} />
      <ProductNutrition product={product} />
      <ProductReviews product={product} />
      <ProductCrossSell currentSlug={product.slug} />
      <WalkingFooter />
    </main>
  );
}
