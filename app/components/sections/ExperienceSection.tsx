

export default function ExperienceSection() {
  return (
    <>
  <section id="experience" className="exp">
    <div className="container">
      <p className="eyebrow">Experience</p>
      <h1 className="exp-title">Where I've <span className="hl">built things</span>.</h1>
      <div className="exp-list">
        {[
          { role: "Associate Software Engineer", org: "Coloxo Labs", date: "Feb 2026 – Present", stack: "Next.js · Node.js · PostgreSQL · Docker · Cloudflare",
            pts: ["Built the microservice backend of creator.lk, a social media and freelance marketplace, and led a team of interns.", "Developed the ReGo (rego.lk) marketplace with listing features, search filtering and SEO, deployed on Cloudflare.", "Built secure REST APIs with JWT auth and role-based access, shipped through Agile sprints, code reviews and CI/CD.", "Ran stress and performance tests on creator.lk with Lighthouse and Selenium."] },
          { role: "Software Engineer Trainee", org: "SriLankan Airlines", date: "Jun 2025 – Jan 2026", stack: "C# · .NET · SQL Server · Angular · React",
            pts: ["Built Shareholder, a loyalty system for 4,000–5,000 employees and shareholders, end to end.", "Rebuilt the frontend of YouLink, the employee portal used by 5,000–6,000 staff, in Angular.", "Built the staff travel portal frontend and a pilot automated training system (SCORM).", "Improved page load performance by removing unused dependencies."] },
          { role: "Freelance Full-Stack Developer", org: "Self-employed", date: "2022 – Present", stack: "Next.js · React · Node.js · PostgreSQL · Python",
            pts: ["Built a RAG-based AI chatbot for client websites using Python and OpenAI GPT models, containerised with Docker.", "Delivered client sites such as Deetage, Deneth Silva Coaching, Sathhiru Fireworks, RS Interiors, Ceylon Drift and Lanka Relief."] },
        ].map((j) => (
          <article className="exp-item" key={j.org}>
            <div className="exp-meta"><span>{j.date}</span><small>{j.stack}</small></div>
            <div className="exp-body">
              <h3>{j.role} <em>· {j.org}</em></h3>
              <ul>{j.pts.map((t) => (<li key={t}>{t}</li>))}</ul>
            </div>
          </article>
        ))}
        <article className="exp-item">
          <div className="exp-meta"><span>Certifications</span><small>Achievements &amp; learning</small></div>
          <div className="exp-body">
            <h3>Certifications &amp; Achievements</h3>
            <ul>
              <li>OpenAI Agents and Workflows (2026)</li>
              <li>OpenAI Applied AI Foundations (2026)</li>
              <li>AI Fluency for Educators — Anthropic <em className="cred">(Credential ID: nxk9fx5mc9mu)</em></li>
              <li>Docker for Developers — LinkedIn Learning (2025)</li>
              <li>Project Management Foundations — LinkedIn Learning (2025)</li>
              <li>What Is Generative AI? — LinkedIn Learning (2025)</li>
              <li>Introduction to Containerization: Docker Beginner Guide — CoDeKu DevOps Academy (2025)</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
    </>
  );
}
