import type { Metadata } from "next";
import ScrollFX from "../components/LazyScrollFX";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import ContactSection from "../components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Sonal Fernando for freelance projects or full-time roles. Email, phone and a contact form.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | Sonal Fernando", url: "/contact", type: "website" },
};

export default function ContactPage() {
  return (
    <>
      <ScrollFX />
      <SiteNav active="contact" />
      <main className="page-main">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
