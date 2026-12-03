import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Map, Hours & 24/7 Dispatch | Ozone Park, Queens NY - WFS",
  description: "Visit Willy Fast Solutions at 97-20 102nd St, Ozone Park, Queens NY 11416. Shop hours: Mon-Sat 8am-8pm. 24/7 mobile field dispatch. Call (718) 404-2038.",
  alternates: {
    canonical: "https://willyfastsolutions.com/contact/",
  },
  openGraph: {
    title: "Map, Hours & 24/7 Dispatch | Ozone Park, Queens NY - WFS",
    description: "Physical depot address, map directions, and operating hours (Mon-Sat 8am-8pm) for Willy Fast Solutions Corp in Ozone Park, Queens NY. 24/7 rapid emergency service.",
    url: "https://willyfastsolutions.com/contact/",
    siteName: "Willy Fast Solutions Corp",
    images: [{ url: "https://willyfastsolutions.com/logo/logo.png", width: 512, height: 512, alt: "WFS Map and Hours" }],
    locale: "en_US",
    type: "website",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
