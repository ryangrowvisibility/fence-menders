import type { Metadata } from "next";
import { Zilla_Slab, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const zilla = Zilla_Slab({
  variable: "--font-zilla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fence Menders — Bakersfield Fence Contractor, Since 1989. Rick's Shop.",
  description:
    "Rick has been fixing and building Bakersfield fences since 1989. Redwood pickets, metal posts, screwed — not nailed. 5.0 across 34 reviews.",
  openGraph: {
    title: "Fence Menders — Bakersfield Fence Contractor Since 1989",
    description:
      "Rick's fence shop. Redwood + metal posts, on-time crews, fair bids. 5.0/34 reviews. 37 years in Bakersfield.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${zilla.variable} ${hanken.variable} ${jetbrains.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
