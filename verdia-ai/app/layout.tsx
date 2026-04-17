import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Verdia AI — Smart Plant Monitoring & IoT Care Platform",
  description:
    "Verdia AI delivers real-time IoT plant health monitoring with AI-powered insights for soil moisture, water reserves, and optimal lighting. Elevate your green sanctuary.",
  keywords: ["plant monitoring", "IoT plants", "AI plant care", "smart garden", "Verdia AI"],
  openGraph: {
    title: "Verdia AI — Elevate Your Green Sanctuary",
    description:
      "Achieve perfect plant wellness with Verdia AI's intelligent IoT monitor and AI-powered care insights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}
