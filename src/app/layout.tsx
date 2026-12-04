import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/constants";

const dmSerifDisplay = DM_Serif_Display({ variable: "--font-dm-serif-display", subsets: ["latin"], weight: "400", display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Vivo — Discover Valle de Bravo", template: `%s | Vivo` },
  description: "Discover the people, places, events and organisations that make Valle de Bravo alive.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSerifDisplay.variable} ${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
