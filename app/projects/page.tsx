import type { Metadata } from "next";
import ScrollFX from "../components/LazyScrollFX";
import SiteNav from "../components/SiteNav";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";

export const metadata: Metadata = { title: "Projects — Sonal Fernando" };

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
    </>
  );
}
