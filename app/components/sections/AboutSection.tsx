import { MagneticButton } from "../motion";

export default function AboutSection() {
  return (
    <>
  <section id="about" className="about">
    <div className="container about-grid">
      <div className="about-side">
        <h1 className="about-name">Sonal Fernando</h1>
        <p className="about-role">Full-Stack Software Engineer</p>
        <p className="about-tagline">I build fast, reliable web products and AI features for real users.</p>
        <div className="about-visual">
          <div className="about-card">
            <img src="/assets/portrait-cutout.webp" alt="Sonal Fernando" width={926} height={987} loading="lazy" decoding="async" />
          </div>
          <div className="about-shadow" aria-hidden></div>
        </div>
      </div>

      <div className="about-copy">
        <p>Hi there! I'm Sonal, and I like building things. I'm a full-stack engineer with 4+ years of experience building production web applications with <b>Next.js</b>, <b>React</b>, <b>TypeScript</b> and <b>Java</b>, plus AI features through <b>LLM integration</b>, <b>RAG pipelines</b> and <b>OpenAI</b>. I also do <b>API integration</b> and <b>architecture design</b>.</p>
        <p>Currently I'm an Associate Software Engineer at <b>Coloxo Labs</b>, where I built the microservice backend of <b>creator.lk</b> and delivered the <b>ReGo</b> marketplace. Before that I worked at <b>SriLankan Airlines</b>, building the staff portals used by thousands of employees.</p>
        <p>I also take on freelance projects, co-authored a paper at <b>IEEE ICCCNT 2025</b>, and I'm reading an MSc in AI at <b>SLIIT</b>. Based in Katunayake, Sri Lanka, and open to full-time roles.</p>
        <div className="cta-row about-cta">
          <MagneticButton href="mailto:hello@sonalfernando.com" className="btn btn-primary">Let's Talk <span aria-hidden>↗</span></MagneticButton>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
