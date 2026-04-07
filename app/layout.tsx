import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://obsession-fitness-preview.vercel.app"),
  title: "Obsession Fitness · PECHS",
  description: "OBSESSION FITNESS in Block 6, PECHS, Karachi — rated 5★ by 41 members.",
  openGraph: {
    title: "Obsession Fitness · PECHS",
    description: "Block 6, PECHS, Karachi's top-rated fitness destination. 41 members strong.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
