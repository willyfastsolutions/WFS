import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile Hydraulic Hose Repair Queens NY | 6,000 PSI Press",
  description:
    "24/7 mobile hydraulic hose repair & on-site crimping up to 6,000 PSI in Ozone Park, Queens NY. JIC, ORFS, DIN, BSP & Code 61/62 for forklifts & excavators.",
  keywords: [
    "mobile hydraulic hose repair queens ny",
    "hydraulic hose repair ozone park ny",
    "on site hydraulic hose crimping nyc",
    "6000 psi hydraulic hose queens ny",
    "emergency hydraulic hose replacement brooklyn ny",
    "forklift hydraulic hose repair queens ny",
    "excavator boom hose replacement nyc",
    "code 61 code 62 split flange hydraulic hose ny",
    "jic orfs din bsp hydraulic fittings queens",
    "24/7 mobile hydraulic hose van long island",
  ],
  alternates: {
    canonical: "https://willyfastsolutions.com/hydraulic-hoses/",
  },
  openGraph: {
    title: "Mobile Hydraulic Hose Repair Queens NY | 6,000 PSI Press - WFS",
    description:
      "24/7 on-site mobile hydraulic hose fabrication up to 6,000 PSI across Queens, Brooklyn, Bronx & Long Island. 2-wire, 4-spiral & 6-spiral hoses for forklifts & excavators.",
    url: "https://willyfastsolutions.com/hydraulic-hoses/",
    siteName: "Willy Fast Solutions Corp",
    images: [
      {
        url: "https://willyfastsolutions.com/images/excavator.webp",
        width: 1200,
        height: 800,
        alt: "24/7 Mobile 6,000 PSI Hydraulic Hose Repair in Queens NY - Willy Fast Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function HydraulicHosesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const hydraulicHoseSchema = {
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
            name: "Mobile Hydraulic Hose Repair",
            item: "https://willyfastsolutions.com/hydraulic-hoses/",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://willyfastsolutions.com/hydraulic-hoses/#service",
        name: "24/7 Mobile Hydraulic Hose Repair & 6,000 PSI On-Site Crimping in Queens, NY",
        serviceType: "Mobile Hydraulic Hose Fabrication & Repair",
        description:
          "On-site emergency hydraulic hose fabrication and mobile crimping up to 6,000 PSI directly at warehouses and construction job sites across Queens, Brooklyn, the Bronx, Manhattan, Staten Island, and Long Island. Stocking 2-wire, 4-spiral, and 6-spiral hoses with JIC, ORFS, NPTF, DIN, BSP, JIS, and SAE Code 61/62 split-flange fittings for forklifts, excavators, backhoes, skid steers, and commercial hydraulic trucks.",
        url: "https://willyfastsolutions.com/hydraulic-hoses/",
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
          "Astoria, NY",
          "Brooklyn, NY",
          "Bronx, NY",
          "Manhattan, NY",
          "Staten Island, NY",
          "Long Island, NY",
        ],
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          url: "https://willyfastsolutions.com/hydraulic-hoses/",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How fast can your mobile hydraulic hose van reach Queens or Brooklyn job sites?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We dispatch fully stocked mobile hydraulic hose vans directly from 97-20 102nd St, Ozone Park, Queens NY 11416 with an average arrival time under 45 minutes across Queens (Maspeth, Jamaica, Long Island City, JFK Cargo, College Point, Flushing) and rapid 24/7 coverage across Brooklyn, the Bronx, Manhattan, Staten Island, and Long Island.",
            },
          },
          {
            "@type": "Question",
            name: "What hydraulic hose pressures and fittings do you carry on-board?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our mobile vans carry 2-wire braided (R2/R16), 4-spiral (R12/4SP), and 6-spiral (R13/R15) hydraulic hoses rated up to 6,000 PSI, along with JIC 37-degree, ORFS flat-face, NPTF, DIN metric, BSP/BSPP, JIS, and SAE Code 61/62 split-flange fittings.",
            },
          },
          {
            "@type": "Question",
            name: "Do you replace blown hoses on-site for both forklifts and heavy excavators?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We cut, match, crimp, install, bleed, and pressure-test hydraulic hoses right on your machine — including forklift mast, tilt, and sideshift hoses (Toyota, Doosan, Yale, Hyster, Linde, Hangcha, Heli, LiuGong, Mitsubishi, Nissan, Shantui) and excavator/backhoe boom, stick, bucket, and auxiliary lines (LiuGong, CAT, Komatsu, SANY).",
            },
          },
          {
            "@type": "Question",
            name: "Can I also bring a blown hydraulic hose to your Ozone Park shop while I wait?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Counter hose fabrication is available Monday through Saturday from 8:00 AM to 8:00 PM at our Ozone Park depot (97-20 102nd St, Queens NY 11416), and mobile emergency hose dispatch runs 24/7. Call +1 (718) 404-2038 before heading over.",
            },
          },
          {
            "@type": "Question",
            name: "Do you service passenger cars, brake lines, or car tires?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Willy Fast Solutions Corp is exclusively a commercial and industrial material handling and heavy equipment service provider. We specialize in commercial hydraulic hoses up to 6,000 PSI, forklift repair, excavator/backhoe hydraulics, pallet jacks, and solid/cushion forklift tire pressing — we do not service passenger cars or automobile tires.",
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
          __html: JSON.stringify(hydraulicHoseSchema),
        }}
      />
      {children}
    </>
  );
}
