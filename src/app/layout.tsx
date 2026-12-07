import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "High Rise Presentation | Island Flats in Kukatpally, Near IDL Lake, Hyderabad",
  description:
    "3 BHK & 4 BHK Island Flats (1,690 – 3,185 sft) across 7 towers on 10.11 acres in Kukatpally – Hi-Tech City, near IDL Lake, Hyderabad. Exclusive private lobby for every home, 3.15 m floor height, Vastu compliant, 70,000 sft clubhouse.",
  keywords: [
    "High Rise Presentation",
    "Island Flats Hyderabad",
    "Kukatpally luxury apartments",
    "IDL Lake Hyderabad",
    "3 BHK 4 BHK Kukatpally",
    "Buildcraft Solutions Kukatpally",
  ],
  openGraph: {
    title: "High Rise Presentation | Island Flats Near IDL Lake, Hyderabad",
    description:
      "Island flats: an exclusive private lobby for every home. 3 BHK & 4 BHK · 1,690 – 3,185 sft · 7 towers · 10.11 acres.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/projects/project-1/assets/hero-page-01.webp",
        width: 2400,
        height: 1350,
        alt: "High Rise Presentation — Island Flats near IDL Lake, Hyderabad",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-travertine-100 text-obsidian-900 selection:bg-bronze-400 selection:text-obsidian-950">
        {children}
      </body>
    </html>
  );
}
