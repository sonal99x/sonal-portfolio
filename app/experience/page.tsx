import type { Metadata } from "next";
import { Breadcrumb } from "../components/JsonLd";
import ScrollFX from "../components/LazyScrollFX";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import ExperienceSection from "../components/sections/ExperienceSection";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience of Sonal Fernando: Associate Software Engineer at Coloxo Labs, Software Engineer Trainee at SriLankan Airlines, and freelance full-stack development.",
  alternates: { canonical: "/experience" },
  openGraph: { title: "Experience | Sonal Fernando", url: "/experience", type: "website", images: ["/opengraph-image"] },
};

export default function ExperiencePage() {
  return (
    <>
      <ScrollFX />
      <SiteNav active="experience" />
      <Breadcrumb name="Experience" path="/experience" />
      <main className="page-main">
        <ExperienceSection />
      </main>
      <Footer />
    </>
  );
}
