import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certified Pre-Owned Forklifts for Sale | Queens NY - WFS",
  description: "Certified pre-owned Toyota, Doosan, Yale, Hyster, Linde, Mitsubishi, Nissan, Hangcha, Heli, LiuGong & Shantui forklifts for sale in Ozone Park, Queens NY.",
  alternates: {
    canonical: "https://willyfastsolutions.com/equipment-sales/",
  },
  openGraph: {
    title: "Certified Pre-Owned Forklifts for Sale | Queens NY - WFS",
    description: "Browse certified pre-owned Toyota, Doosan, Yale, Hyster, Linde, Mitsubishi, Nissan, Hangcha, Heli & LiuGong forklifts in Queens & Metro NY with warranty.",
    url: "https://willyfastsolutions.com/equipment-sales/",
    siteName: "Willy Fast Solutions Corp",
    images: [{ url: "https://willyfastsolutions.com/logo/logo.png", width: 512, height: 512, alt: "WFS Forklift Sales" }],
    locale: "en_US",
    type: "website",
  },
};

export default function EquipmentSalesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
