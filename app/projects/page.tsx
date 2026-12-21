import type { Metadata } from "next";
import { Breadcrumb, JsonLd } from "../components/JsonLd";
import ScrollFX from "../components/LazyScrollFX";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Websites, e-commerce stores and AI products built by Sonal Fernando: Greenfield Global, Deetage, Velora, Ceylon Drift, creator.lk, ReGo and more.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects | Sonal Fernando", url: "/projects", type: "website", images: ["/opengraph-image"] },
};

export default function ProjectsPage() {
  return (
    <>
    <ScrollFX />
    <SiteNav active="projects" />
    <Breadcrumb name="Projects" path="/projects" />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "CreativeWork", name: p.name, description: p.desc, ...(p.href ? { url: p.href } : {}), author: { "@type": "Person", name: "Sonal Fernando" } } })) }} />
    <main className="proj proj-page">
      <div className="container">
        <p className="eyebrow">All projects</p>
        <h1 className="exp-title">Things I've <span className="hl">shipped</span>.</h1>
        <div className="proj-grid">
          {PROJECTS.map((p) => (<ProjectCard p={p} key={p.name} />))}
        </div>
      </div>
    </main>
    <Footer />
    </>
  );
}
