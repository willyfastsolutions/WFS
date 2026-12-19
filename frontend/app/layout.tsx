import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://willyfastsolutions.com"),
  title: "Forklift Repair & Pallet Jacks | Ozone Park, Queens - WFS",
  description: "24/7 mobile forklift repair, pallet jacks, backhoe & excavator hydraulic hoses (6,000 PSI) in Ozone Park, Queens NY. Shop Mon-Sat 8am-8pm. (718) 404-2038.",
  keywords: [
    "forklift repair ozone park ny",
    "forklift repair queens ny",
    "reparacion de montacargas queens",
    "doosan forklift repair queens ny",
    "yale hyster linde forklift repair nyc",
    "hangcha heli liugong shantui forklift service ny",
    "toyota mitsubishi nissan forklift mechanic queens",
    "liugong caterpillar komatsu sany excavator repair ny",
    "pallet jack repair queens ny",
    "hydraulic hoses heavy equipment new york",
    "mobile forklift tire pressing ny",
    "Willy Fast Solutions Corp"
  ],
  authors: [{ name: "Willy Fast Solutions Corp", url: "https://willyfastsolutions.com" }],
  creator: "Willy Fast Solutions Corp",
  publisher: "Willy Fast Solutions Corp",
  alternates: {
    canonical: "https://willyfastsolutions.com/",
  },
  other: {
    "geo.region": "US-NY",
    "geo.placename": "Ozone Park, Queens, New York",
    "geo.position": "40.6865;-73.8443",
    "ICBM": "40.6865, -73.8443",
    "telephone": "+1-718-404-2038",
  },
  openGraph: {
    title: "Forklift Repair & Pallet Jacks | Ozone Park, Queens - WFS",
    description: "24/7 mobile forklift repair, pallet jacks, backhoe & excavator hydraulic hoses (6,000 PSI) in Ozone Park & Queens, NY. Shop Mon-Sat 8am-8pm. Call +1 (718) 404-2038.",
    url: "https://willyfastsolutions.com/",
    siteName: "Willy Fast Solutions Corp",
    images: [
      {
        url: "https://willyfastsolutions.com/logo/logo.png",
        width: 512,
        height: 512,
        alt: "Willy Fast Solutions Corp Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Forklift Repair & Pallet Jacks | Ozone Park, Queens - WFS",
    description: "24/7 mobile forklift repair, pallet jacks, backhoes & 6,000 PSI hydraulic hoses in Ozone Park & Queens, NY. Call +1 (718) 404-2038.",
    images: ["https://willyfastsolutions.com/logo/logo.png"],
  },
  verification: {
    google: "o_MuPfOQ3MKH-t19KYiqfoTUAiH-kNBs6SBU22BkCow",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": "https://willyfastsolutions.com/#localbusiness",
    "name": "Willy Fast Solutions Corp",
    "alternateName": ["WillyFastSolutions", "Willy Fast Solutions Montacargas NY"],
    "url": "https://willyfastsolutions.com",
    "logo": "https://willyfastsolutions.com/logo/logo.png",
    "image": "https://willyfastsolutions.com/logo/logo.png",
    "telephone": "+1-718-404-2038",
    "email": "info@willyfastsolutions.com",
    "priceRange": "$$",
    "currenciesAccepted": "USD",
    "paymentAccepted": "Cash, Credit Card, Zelle, Check, Wire Transfer",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "97-20 102nd St",
      "addressLocality": "Ozone Park",
      "addressRegion": "NY",
      "postalCode": "11416",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.6865,
      "longitude": -73.8443
    },
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61595031945379",
      "https://www.instagram.com/willyfastsolution/",
      "https://www.tiktok.com/@willyfastsolution",
      "https://www.yelp.com/biz/willy-fastsolutions-ozone-park"
    ],
    "hasMap": "https://maps.google.com/?q=Willy+Fast+Solutions+Corp+97-20+102nd+St+Ozone+Park+NY+11416",
    "areaServed": [
      { "@type": "City", "name": "Ozone Park" },
      { "@type": "City", "name": "South Ozone Park" },
      { "@type": "City", "name": "Howard Beach" },
      { "@type": "City", "name": "Woodhaven" },
      { "@type": "City", "name": "Richmond Hill" },
      { "@type": "City", "name": "Queens" },
      { "@type": "City", "name": "Brooklyn" },
      { "@type": "City", "name": "Long Island City" },
      { "@type": "City", "name": "Jamaica" },
      { "@type": "City", "name": "Flushing" },
      { "@type": "City", "name": "Astoria" },
      { "@type": "City", "name": "Bronx" },
      { "@type": "City", "name": "Manhattan" },
      { "@type": "City", "name": "Staten Island" },
      { "@type": "AdministrativeArea", "name": "Long Island" },
      { "@type": "AdministrativeArea", "name": "New York" },
      { "@type": "AdministrativeArea", "name": "New Jersey" }
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "20:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "21",
      "reviewCount": "21"
    },
    "knowsAbout": [
      "Doosan Forklift Repair",
      "Yale Forklift Repair",
      "Hyster Forklift Repair",
      "Linde Forklift Repair",
      "Shantui Forklift Repair",
      "Hangcha Forklift Repair",
      "Heli Forklift Repair",
      "LiuGong Forklift & Excavator Repair",
      "Mitsubishi Forklift Repair",
      "Toyota Forklift Repair",
      "Nissan Forklift Repair",
      "Caterpillar Excavator Repair",
      "Komatsu Excavator Repair",
      "SANY Excavator Repair",
      "Mobile 6000 PSI Hydraulic Hose Fabrication",
      "Commercial Forklift Solid & Cushion Tire Pressing",
      "Pallet Jack Repair & Sales"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Heavy Machinery & Maintenance Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Forklift Preventive Maintenance & Mobile Repair Service",
            "description": "On-site forklift repair, mast alignment, hydraulic diagnostics, brakes, and OSHA inspections for Doosan, Yale, Hyster, Linde, Shantui, Hangcha, Heli, LiuGong, Mitsubishi, Toyota, and Nissan lift trucks in Ozone Park, Queens, Brooklyn, and NY."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Pallet Jack Sales & Mobile Hydraulic Repair (Manual & Electric)",
            "description": "New and pre-owned pallet jack sales, manual hydraulic pallet truck repair, electric walkie stacker maintenance, hydraulic cylinder repacking, and wheel replacement in Ozone Park, Queens, and NYC."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Forklift Equipment Sales & Pre-Owned Certified Machinery",
            "description": "Certified pre-owned and new forklifts (Toyota, Doosan, Yale, Hyster, Linde, Mitsubishi, Nissan, Hangcha, Heli, LiuGong, Shantui), LPG, electric, and diesel warehouse machinery with mechanical warranty across Ozone Park, Queens, NY & NJ."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Excavator & Backhoe Hydraulic Service & Mobile Maintenance (Retroexcavadoras)",
            "description": "Mobile excavator and backhoe mechanical repair, high-pressure boom hose crimping (up to 6,000 PSI), hydraulic cylinder rebuilds, and track tensioning for LiuGong, Caterpillar (CAT), Komatsu, and SANY excavators in Ozone Park, Queens, and New York."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Custom Hydraulic Hose Fabrication & Emergency Replacement",
            "description": "Mobile high-pressure hydraulic hose crimping and on-site fitting replacement up to 6,000 PSI for backhoes, excavators, skid steers, and forklifts in Ozone Park, Queens, and NYC."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Commercial Forklift Solid & Cushion Tire Pressing (Industrial Only)",
            "description": "Solid pneumatic forklift tires, press-on cushion smooth/traction tires, non-marking warehouse tires, and on-site mobile hydraulic tire pressing in Queens, Brooklyn, and NY. Commercial forklifts and industrial equipment only (no passenger car tires)."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Automated Fleet Telemetry & Hour Meter Audits",
            "description": "24/7 cloud logging of machine operating hours with automated PDF compliance reports sent to fleet supervisors."
          }
        }
      ]
    },
    "review": [
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Carlos Mendez" },
        "datePublished": "2026-08-10",
        "reviewBody": "Excelente servicio. Se nos reventó una manguera hidráulica en un forklift Toyota y Willy llegó en 40 minutos a prensar la manguera nueva. 100% recomendado en Queens.",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Manuel Ortiz" },
        "datePublished": "2026-09-05",
        "reviewBody": "Compramos 2 pallet jacks hidráulicos para nuestra bodega en Brooklyn y además nos repararon una transpaleta eléctrica Crown que no levantaba carga. Excelente precio y servicio en Queens.",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Robert Kowalski" },
        "datePublished": "2026-08-18",
        "reviewBody": "Best forklift maintenance service in New York. They handle routine PM checks for our 4 Bobcat skid steers and Caterpillar excavator.",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Frank DeSantis" },
        "datePublished": "2026-09-12",
        "reviewBody": "Fast mobile repair on our Caterpillar backhoe in Queens. Replaced blown hydraulic boom hoses and rebuilt the bucket cylinder on-site. Back in action in less than 2 hours.",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "David Rodriguez" },
        "datePublished": "2026-08-25",
        "reviewBody": "Compramos un montacargas Toyota certificado con Willy Fast Solutions y el equipo vino impecable. Gran honestidad y profesionalismo.",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
      }
    ]
  };

  const websiteAndSitelinksSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://willyfastsolutions.com/#website",
        "url": "https://willyfastsolutions.com/",
        "name": "Willy Fast Solutions Corp",
        "description": "Commercial Forklift Repair, Mobile Hydraulic Hoses & Heavy Machinery in New York",
        "publisher": {
          "@id": "https://willyfastsolutions.com/#localbusiness"
        }
      },
      {
        "@type": "ItemList",
        "@id": "https://willyfastsolutions.com/#sitelinks",
        "name": "Willy Fast Solutions - Primary Sitelinks",
        "itemListElement": [
          {
            "@type": "SiteNavigationElement",
            "position": 1,
            "name": "Commercial Services",
            "description": "Emergency on-site forklift repair, mobile hydraulic hose crimping up to 6,000 PSI, and pallet jack rebuilds across Queens and NYC.",
            "url": "https://willyfastsolutions.com/services/"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 2,
            "name": "Equipment Sales",
            "description": "Certified pre-owned Toyota, Doosan, Yale, Hyster, Linde, Mitsubishi, Nissan, Hangcha, Heli, LiuGong & Shantui forklifts for sale with mechanical warranty.",
            "url": "https://willyfastsolutions.com/equipment-sales/"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 3,
            "name": "Map & Hours",
            "description": "Visit our physical facility at 97-20 102nd St, Ozone Park, Queens NY 11416. Shop hours: Mon-Sat 8am-8pm. 24/7 mobile field service.",
            "url": "https://willyfastsolutions.com/contact/"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 4,
            "name": "Fleet Software",
            "description": "Dedicated cloud platform for fleet telemetry, autonomous horometer tracking, and digital OSHA daily pre-shift inspection checklists.",
            "url": "https://willyfastsolutions.com/software/"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 5,
            "name": "Customer Reviews",
            "description": "Verified Google customer reviews and 5.0 star testimonials from Queens, Brooklyn, and Long Island warehouse and logistics managers.",
            "url": "https://willyfastsolutions.com/#reviews"
          }
        ]
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="google-site-verification" content="o_MuPfOQ3MKH-t19KYiqfoTUAiH-kNBs6SBU22BkCow" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema)
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteAndSitelinksSchema)
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
