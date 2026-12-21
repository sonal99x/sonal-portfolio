import type { Metadata } from "next";
import { Breadcrumb } from "../components/JsonLd";
import ScrollFX from "../components/LazyScrollFX";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import ServicesSection from "../components/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Services",
  description: "Web development, mobile apps, AI & LLM integration, backend APIs, UI/UX design and DevOps services by Sonal Fernando.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services | Sonal Fernando", url: "/services", type: "website", images: ["/opengraph-image"] },
};

export default function ServicesPage() {
  return (
    <>
      <ScrollFX />
      <SiteNav active="services" />
      <Breadcrumb name="Services" path="/services" />
      <main className="page-main">
        <ServicesSection />
      </main>
      <Footer />
    </>
  );
}
