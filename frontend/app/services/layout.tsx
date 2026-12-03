import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forklift Repair & Hydraulic Hoses | Queens NY - WFS",
  description: "24/7 mobile forklift repair, 6,000 PSI hydraulic hose crimping, backhoe & excavator service, pallet jack rebuilds & tire pressing in Ozone Park, Queens NY.",
  alternates: {
    canonical: "https://willyfastsolutions.com/services/",
  },
  openGraph: {
    title: "Forklift Repair & Hydraulic Hoses | Queens NY - WFS",
    description: "On-site forklift diagnostics, mobile 6,000 PSI hydraulic hose press, backhoe & excavator maintenance, pallet jack rebuilds & tire pressing across Metro NYC.",
    url: "https://willyfastsolutions.com/services/",
    siteName: "Willy Fast Solutions Corp",
    images: [{ url: "https://willyfastsolutions.com/logo/logo.png", width: 512, height: 512, alt: "WFS Services" }],
    locale: "en_US",
    type: "website",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
