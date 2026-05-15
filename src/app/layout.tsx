import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const display = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://moodie.com.ar"),
  title: {
    default: "Moodie · Gomitas funcionales premium en Argentina",
    template: "%s · Moodie"
  },
  description:
    "Gomitas funcionales con activos clínicos: ashwagandha, magnesio, melatonina, colágeno y más. 10 fórmulas para foco, calma, energía, sueño, belleza y longevidad. Envíos a todo Argentina.",
  keywords: [
    "gomitas funcionales",
    "suplementos Argentina",
    "ashwagandha gomitas",
    "melatonina gomitas",
    "vitaminas en gomitas",
    "Moodie",
    "Moodie gomitas",
    "gomitas calma",
    "gomitas sueño",
    "nootrópicos",
    "colágeno gomitas",
    "energía natural",
    "wellness Argentina"
  ],
  authors: [{ name: "Moodie" }],
  creator: "Moodie",
  publisher: "Moodie",
  alternates: {
    canonical: "https://moodie.com.ar",
    languages: { "es-AR": "https://moodie.com.ar" }
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://moodie.com.ar",
    siteName: "Moodie",
    title: "Moodie · Gomitas funcionales premium",
    description:
      "10 fórmulas con activos clínicos: Calma, Energía, Foco, Sueño, Belleza, Longevidad y más. Envíos a todo Argentina.",
    images: [
      {
        url: "/og/moodie-og.png",
        width: 1200,
        height: 630,
        alt: "Moodie · Gomitas funcionales"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Moodie · Gomitas funcionales premium",
    description:
      "10 fórmulas con activos clínicos para tu mood. Envíos a todo Argentina.",
    images: ["/og/moodie-og.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" }
  },
  category: "health",
  other: {
    "geo.region": "AR",
    "geo.placename": "Argentina",
    "geo.position": "-34.6037;-58.3816",
    ICBM: "-34.6037, -58.3816"
  }
};

export const viewport: Viewport = {
  themeColor: "#FBF6E9",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR" className={`${sans.variable} ${display.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Moodie",
              url: "https://moodie.com.ar",
              logo: "https://moodie.com.ar/og/moodie-og.png",
              sameAs: [
                "https://www.instagram.com/moodie.ar",
                "https://www.tiktok.com/@moodie.ar"
              ],
              address: {
                "@type": "PostalAddress",
                addressCountry: "AR",
                addressLocality: "Buenos Aires"
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: "hola@moodie.com.ar",
                areaServed: "AR"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Moodie",
              url: "https://moodie.com.ar",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://moodie.com.ar/?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
