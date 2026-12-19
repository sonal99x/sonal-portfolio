import type { Metadata } from "next";
import ScrollFX from "../components/LazyScrollFX";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import AboutSection from "../components/sections/AboutSection";

export const metadata: Metadata = {
  title: "About",
  description: "Sonal Fernando is a full-stack software engineer and AI engineer from Sri Lanka, working with Next.js, React, TypeScript, Java and LLM / RAG pipelines.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About | Sonal Fernando", url: "/about", type: "website" },
};

export default function AboutPage() {
  return (
    <>
      <ScrollFX />
      <SiteNav active="about" />
      <main className="page-main">
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
