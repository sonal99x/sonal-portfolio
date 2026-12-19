import type { Project } from "../data/projects";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="proj-card">
      <div className="proj-thumb">
        {p.image ? <img src={p.image} alt={`${p.name} preview`} loading="lazy" decoding="async" width={1330} height={700} /> : <div className="proj-cover"><i /><b>{p.name}</b><em>{p.stack.split(" · ")[0]}</em></div>}
      </div>
      <div className="proj-body">
        <h3>{p.name}</h3>
        <p>{p.desc}</p>
        <small>{p.stack}</small>
        {p.href && (<a href={p.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}>Visit ↗</a>)}
      </div>
    </article>
  );
}
