import { BRAND } from "../brandIcons";

export default function ServicesSection() {
  return (
    <>
  <section id="services" className="svc">
    <div className="container">
      <p className="eyebrow">Services</p>
      <h1 className="exp-title">What I can <span className="hl">build for you</span>.</h1>
      <div className="svc-grid">
        {[
          { icons: ["react","nextjs","typescript"], t: "Web Development", d: "Fast, SEO-ready websites and web apps with Next.js, React and TypeScript, from landing pages to full e-commerce." },
          { icons: ["android","apple","react"], t: "Mobile App Development", d: "Mobile apps for iOS and Android, connected to your backend and APIs." },
          { icons: ["openai","claude"], t: "AI & LLM Integration", d: "Chatbots and AI features using RAG pipelines and OpenAI, trained on your own content." },
          { icons: ["node","postgres","docker"], t: "Backend & API Development", d: "Secure REST APIs, microservices and architecture design with Node.js and PostgreSQL." },
          { icons: ["figma"], t: "UI/UX Design", d: "Clean, intuitive interfaces and user flows, designed with the end user in mind." },
          { icons: ["docker","vercel","cloudflare"], t: "Deployment & DevOps", d: "Docker, CI/CD and production deployments on Vercel and Cloudflare." },
        ].map(({ icons, t, d }) => (
          <article className="svc-card" key={t}>
            <span className="svc-icons">
              {icons.map((k) => (
                <svg key={k} viewBox="0 0 24 24" width="30" height="30" fill="#121826" role="img" aria-label={BRAND[k].name}><path d={BRAND[k].path} /></svg>
              ))}
            </span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
    </>
  );
}
