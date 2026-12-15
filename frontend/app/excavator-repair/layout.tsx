import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Excavator Repair Queens NY | LiuGong, CAT, Komatsu, SANY",
  description:
    "24/7 mobile excavator & backhoe repair in Ozone Park, Queens NY. Certified mechanics for LiuGong, CAT, Komatsu & SANY. 6,000 PSI hoses. Call (718) 404-2038.",
  keywords: [
    "excavator repair queens ny",
    "excavator repair ozone park ny",
    "liugong excavator repair queens ny",
    "sany excavator repair queens ny",
    "caterpillar excavator repair queens ny",
    "cat excavator repair nyc",
    "komatsu excavator repair queens ny",
    "mobile excavator hydraulic repair nyc",
    "backhoe repair queens ny",
    "excavator hydraulic hose repair 6000 psi nyc",
    "boom cylinder rebuild queens ny",
    "skid steer repair queens ny",
  ],
  alternates: {
    canonical: "https://willyfastsolutions.com/excavator-repair/",
  },
  openGraph: {
    title: "Excavator Repair Queens NY | LiuGong, CAT, Komatsu, SANY - WFS",
    description:
      "On-site mobile excavator & backhoe repair across Queens, Brooklyn, Bronx & Long Island. LiuGong, Caterpillar (CAT), Komatsu & SANY field mechanics + 6,000 PSI hose press.",
    url: "https://willyfastsolutions.com/excavator-repair/",
    siteName: "Willy Fast Solutions Corp",
    images: [
      {
        url: "https://willyfastsolutions.com/images/excavator.webp",
        width: 1200,
        height: 800,
        alt: "Mobile Excavator and Backhoe Repair in Queens NY - Willy Fast Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function ExcavatorRepairLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const excavatorServiceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://willyfastsolutions.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Commercial Services",
            item: "https://willyfastsolutions.com/services/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Excavator & Backhoe Repair",
            item: "https://willyfastsolutions.com/excavator-repair/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://willyfastsolutions.com/excavator-repair/#service",
        name: "Mobile Excavator & Backhoe Hydraulic Repair in Queens, NY",
        serviceType: "Heavy Equipment & Excavator Repair",
        description:
          "24/7 on-site mobile mechanical diagnostics, 6,000 PSI hydraulic hose crimping, boom/stick/bucket cylinder repacking, track tensioning, and diesel powertrain repair for LiuGong, Caterpillar (CAT), Komatsu, and SANY excavators and backhoes across Queens and Metro NYC.",
        url: "https://willyfastsolutions.com/excavator-repair/",
        provider: {
          "@id": "https://willyfastsolutions.com/#localbusiness",
        },
        areaServed: [
          "Ozone Park, Queens, NY",
          "Queens, NY",
          "Maspeth, NY",
          "Jamaica, NY",
          "Long Island City, NY",
          "College Point, NY",
          "Flushing, NY",
          "Brooklyn, NY",
          "Bronx, NY",
          "Manhattan, NY",
          "Staten Island, NY",
          "Long Island, NY",
        ],
        brand: [
          { "@type": "Brand", name: "LiuGong" },
          { "@type": "Brand", name: "Caterpillar" },
          { "@type": "Brand", name: "Komatsu" },
          { "@type": "Brand", name: "SANY" },
        ],
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          url: "https://willyfastsolutions.com/excavator-repair/",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Do you provide mobile repair for LiuGong and SANY excavators in Queens, NY?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Willy Fast Solutions Corp dispatches certified mobile field mechanics directly from Ozone Park, Queens to construction sites across NYC and Long Island to service LiuGong and SANY mini and full-size excavators, including hydraulic systems, cylinders, hoses, and diesel engines.",
            },
          },
          {
            "@type": "Question",
            name: "Can you repair Caterpillar (CAT) and Komatsu excavators on our job site without lowboy hauling?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our mobile heavy equipment service vans perform on-site diagnostics, boom and bucket cylinder repacking, 6,000 PSI hose fabrication, track tensioning, and electrical/diesel repairs right at your Queens or NYC job site so you avoid expensive lowboy transport and permits.",
            },
          },
          {
            "@type": "Question",
            name: "Can you fabricate 6,000 PSI hydraulic hoses for excavator booms and arms on-site?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Every mobile service van carries an on-board hydraulic crimper stocked with 2-wire, 4-spiral, and 6-spiral hoses rated up to 6,000 PSI, plus JIC, ORFS, DIN, BSP, and Code 61/62 split-flange fittings used on LiuGong, CAT, Komatsu, and SANY excavators.",
            },
          },
          {
            "@type": "Question",
            name: "Which boroughs and neighborhoods do your mobile excavator mechanics cover?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We dispatch from 97-20 102nd St, Ozone Park, Queens NY 11416 with under 45-minute average arrival across Queens (Maspeth, Jamaica, Long Island City, College Point, Flushing, Astoria) and rapid coverage across Brooklyn, the Bronx, Manhattan, Staten Island, and Long Island.",
            },
          },
          {
            "@type": "Question",
            name: "What are your shop hours and 24/7 emergency excavator dispatch number?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our Ozone Park facility is open Monday through Saturday from 8:00 AM to 8:00 PM, and our emergency mobile field service operates 24/7. Call or WhatsApp +1 (718) 404-2038 for immediate dispatch.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(excavatorServiceSchema),
        }}
      />
      {children}
    </>
  );
}
