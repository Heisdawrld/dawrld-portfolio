import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DAWRLD — 3D Portfolio",
  description:
    "The 3D portfolio of DAWRLD: live demos, client platforms and an explorable room. Built with Next.js, React Three Fiber and a lot of neon.",
  keywords: ["DAWRLD", "portfolio", "3D", "Three.js", "React Three Fiber", "creative developer"],
  openGraph: {
    title: "DAWRLD — 3D Portfolio",
    description: "Live demos, client platforms and an explorable room. Built in orbit.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050208",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="void" className={`${display.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
