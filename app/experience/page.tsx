import type { Metadata } from "next";
import ScrollFX from "../components/LazyScrollFX";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import ExperienceSection from "../components/sections/ExperienceSection";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience of Sonal Fernando: Associate Software Engineer at Coloxo Labs, Software Engineer Trainee at SriLankan Airlines, and freelance full-stack development.",
  alternates: { canonical: "/experience" },
  openGraph: { title: "Experience | Sonal Fernando", url: "/experience", type: "website" },
};

export default function ExperiencePage() {
  return (
    <>
      <ScrollFX />
      <SiteNav active="experience" />
      <main className="page-main">
        <ExperienceSection />
      </main>
      <Footer />
    </>
  );
}
