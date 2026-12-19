import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--f-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["700", "800"], display: "swap", variable: "--f-mono" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-script" });

export const metadata: Metadata = {
  title: "Sonal Fernando — Software Engineer & AI Engineer",
  description:
    "Product builder, software engineer, innovator and AI engineer building modern, scalable digital products.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sonalfernando.vercel.app"),
  openGraph: {
    title: "Sonal Fernando — Software Engineer & AI Engineer",
    description: "Full-stack engineer building fast, reliable web products and AI features.",
    type: "website",
    siteName: "Sonal Fernando",
  },
  twitter: { card: "summary", creator: "@sonalshaminda" },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='32' fill='none' stroke='%23FFC800' stroke-width='6'/%3E%3Ctext x='50' y='60' font-size='30' text-anchor='middle' fill='%23121826' font-family='sans-serif' font-weight='700'%3ESF%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFC800",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
