import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--f-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["700", "800"], display: "swap", variable: "--f-mono" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-script" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://sonalfernando.com";
const TITLE = "Sonal Fernando — Software Engineer & AI Engineer in Sri Lanka";
const DESC =
  "Full-stack and AI engineer in Sri Lanka. I build fast Next.js and React web apps, mobile apps, APIs and LLM / RAG features. Open to freelance and full-time work.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s | Sonal Fernando" },
  description: DESC,
  applicationName: "Sonal Fernando",
  authors: [{ name: "Sonal Fernando", url: SITE }],
  creator: "Sonal Fernando",
  keywords: [
    "Sonal Fernando", "software engineer Sri Lanka", "full-stack developer Sri Lanka", "AI engineer",
    "Next.js developer", "React developer", "TypeScript", "LLM integration", "RAG chatbot developer",
    "web developer Sri Lanka", "freelance developer Sri Lanka", "mobile app developer", "portfolio",
  ],
  alternates: { canonical: "./" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: SITE,
    type: "website",
    siteName: "Sonal Fernando",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", creator: "@sonalshaminda", title: TITLE, description: DESC },
  category: "technology",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Sonal Fernando",
      url: SITE,
      jobTitle: "Full-Stack Software Engineer & AI Engineer",
      description: DESC,
      email: "mailto:hello@sonalfernando.com",
      telephone: "+94710978668",
      address: { "@type": "PostalAddress", addressLocality: "Katunayake", addressCountry: "LK" },
      worksFor: { "@type": "Organization", name: "Coloxo Labs" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "SLIIT" },
      knowsAbout: ["Next.js", "React", "TypeScript", "Java", "Node.js", "PostgreSQL", "Docker", "LLM integration", "RAG", "OpenAI", "UI/UX design"],
      sameAs: ["https://github.com/sonal99x", "https://linkedin.com/in/sonal-fernando1", "https://x.com/sonalshaminda"],
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Sonal Fernando", inLanguage: "en", publisher: { "@id": `${SITE}/#person` } },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#service`,
      name: "Sonal Fernando — Software Development",
      url: SITE,
      areaServed: "Worldwide",
      provider: { "@id": `${SITE}/#person` },
      serviceType: ["Web development", "Mobile app development", "AI & LLM integration", "Backend & API development", "UI/UX design", "Deployment & DevOps"],
    },
  ],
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
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
