import type { Metadata } from "next";
import ScrollFX from "../components/LazyScrollFX";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Websites, e-commerce stores and AI products built by Sonal Fernando: Greenfield Global, Deetage, Velora, Ceylon Drift, creator.lk, ReGo and more.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects | Sonal Fernando", url: "/projects", type: "website" },
};

export default function ProjectsPage() {
  return (
    <>
    <ScrollFX />
    <SiteNav active="projects" />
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
