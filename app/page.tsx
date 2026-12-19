"use client";

import { useEffect } from "react";
import { BRAND } from "./components/brandIcons";
import { TECH_ICONS } from "./components/techIcons";
import ProjectCard from "./components/ProjectCard";
import { PROJECTS } from "./data/projects";
import { Mail, MapPin, Phone } from "lucide-react";
import ScrollFX from "./components/LazyScrollFX";
import ContactForm from "./components/ContactForm";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParallaxLayer, MagneticButton } from "./components/motion";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const menuBtn = document.getElementById("menuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (!menuBtn || !drawer) return;

    const closeMenu = () => { drawer.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
    const toggleMenu = () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    };
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.addEventListener("click", toggleMenu);

    const drawerLinks = Array.from(drawer.querySelectorAll("a"));
    drawerLinks.forEach((a) => a.addEventListener("click", closeMenu));
    const onDocClick = (e: Event) => {
      const t = e.target as Node;
      if (drawer.classList.contains("open") && !drawer.contains(t) && !menuBtn.contains(t)) closeMenu();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeMenu(); };
    let lastY = window.scrollY;
    const onMenuScroll = () => { if (Math.abs(window.scrollY - lastY) > 40) { lastY = window.scrollY; closeMenu(); } };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onMenuScroll, { passive: true });

    const cleanupFns: Array<() => void> = [];
    const navEl = document.querySelector(".site-nav");
    const onScroll = () => navEl?.classList.toggle("scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanupFns.push(() => window.removeEventListener("scroll", onScroll));
    cleanupFns.push(() => { document.removeEventListener("click", onDocClick); document.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onMenuScroll); });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // ---------- Hero motion graphics ----------
      const q = (sel: string) => gsap.utils.toArray<HTMLElement>(sel);
      if (reduceMotion) {
        gsap.set(".hero-anim, .hero-stage, .bs-ch, .hero-title > span > span", { opacity: 1, y: 0, yPercent: 0, scale: 1, clearProps: "filter" });
      } else {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".hero-bg .bg-a", { scale: 0.2, opacity: 0, transformOrigin: "85% 15%", duration: 1.6, ease: "expo.out" }, 0)
          .from(".hero-badge", { opacity: 0, x: -28, duration: 0.7 }, 0.15)
          .from(".hero-title > span > span", { yPercent: 115, rotate: 4, transformOrigin: "left bottom", duration: 1.1, stagger: 0.14 }, 0.3)
          .from(".roles span", { opacity: 0, y: 18, duration: 0.6, stagger: 0.08 }, 0.85)
          .from(".lede", { opacity: 0, y: 22, duration: 0.7 }, 1.0)
          .from(".cta-row", { opacity: 0, y: 28, duration: 0.8 }, 1.15)
          .from(".hero-stage", { opacity: 0, scale: 0.8, y: 70, duration: 1.3, ease: "expo.out" }, 0.35)
           .from(".bs-ch", { opacity: 0, duration: 0.01, stagger: 0.09 }, 1.3)
          .fromTo(".signature", { clipPath: "inset(-40% 100% -40% -20%)" }, { clipPath: "inset(-40% -20% -40% -20%)", duration: 1.3, ease: "power2.inOut", clearProps: "clipPath" }, 2.0)
          .from(".signature svg path", { strokeDasharray: 220, strokeDashoffset: 220, duration: 0.9, ease: "power2.out" }, 2.8)

        // Continuous motion
        gsap.to(".hero-photo", { y: -12, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(".hero-bg .bg-a", { scale: 1.05, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.8 });
        q(".fx").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 16 : -16, x: i % 2 ? -8 : 8, rotate: i % 2 ? -25 : 25, duration: 3 + i * 0.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2 });
        });

        // Mouse parallax (desktop pointers only)
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          const hero = document.getElementById("hero");
          const photoX = gsap.quickTo(".hero-photo-wrap", "x", { duration: 0.8, ease: "power3.out" });
          const photoY = gsap.quickTo(".hero-photo-wrap", "y", { duration: 0.8, ease: "power3.out" });
          const bgX = gsap.quickTo(".hero-bg .bg-a", "x", { duration: 1.4, ease: "power3.out" });
          const bgY = gsap.quickTo(".hero-bg .bg-a", "y", { duration: 1.4, ease: "power3.out" });
          const onMove = (e: MouseEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            photoX(nx * 26); photoY(ny * 18);
            bgX(nx * -40); bgY(ny * -30);
          };
          hero?.addEventListener("mousemove", onMove);
          cleanupFns.push(() => hero?.removeEventListener("mousemove", onMove));
        }
      }

      // About: photo flies in on scroll, 
      if (!reduceMotion) {
        gsap
          .timeline({ scrollTrigger: { trigger: ".about-visual", start: "top 82%", once: true } })
          .from(".about-card", { x: -240, y: 140, rotate: -14, scale: 0.65, opacity: 0, duration: 1.5, ease: "power4.out" })
          .from(".about-shadow", { opacity: 0, scaleX: 0.3, duration: 1, ease: "power2.out" }, "-=0.9");
      }

      // Section fade-up on scroll
      gsap.utils.toArray<HTMLElement>("#about, #experience, #projects, #skills, #education, #contact").forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 36,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: section, start: "top 85%", once: true },
        });
      });

      // Staggered card / item reveals
      const staggerGroups = [
        { container: ".exp-timeline", items: ".exp-item" },
        { container: ".projects-grid, #projects", items: ".project-card" },
        { container: ".skills-grid", items: ".skill-card" },
        { container: ".stats-grid", items: ".stat-card" },
      ];
      staggerGroups.forEach(({ container, items }) => {
        const containerEl = document.querySelector(container);
        const itemEls = gsap.utils.toArray<HTMLElement>(items);
        if (!containerEl || itemEls.length === 0) return;
        gsap.from(itemEls, {
          opacity: 0,
          y: 30,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: { trigger: containerEl, start: "top 82%", once: true },
        });
      });
    });

    const navLinks = document.querySelectorAll("[data-nav-id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("data-nav-id") === id);
            });
          }
        });
      },
      { threshold: 0, rootMargin: "-45% 0px -50% 0px" }
    );
    const sectionIds = ["about", "experience", "projects", "services", "contact"];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });

    const portraitFlip = document.querySelector(".portrait-flip");
    const toggleFlip = () => portraitFlip?.classList.toggle("flipped");
    if (portraitFlip && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      portraitFlip.addEventListener("click", toggleFlip);
    }

    return () => {
      cleanupFns.forEach((fn) => fn());
      menuBtn.removeEventListener("click", toggleMenu);
      drawerLinks.forEach((a) => a.removeEventListener("click", closeMenu));
      navObserver.disconnect();
      ctx.revert();
      portraitFlip?.removeEventListener("click", toggleFlip);
    };
  }, []);

  return (
<div id="root">
  <ScrollFX />
  <div className="hero-bg" aria-hidden><i className="bg-a"></i><i className="bg-b"></i><i className="bg-c"></i></div>

  <nav className="site-nav">
    <div className="container nav-inner">
      <a href="#hero" className="brand">Sonal Fernando</a>
      <div className="nav-links">
        <a href="#hero" data-nav-id="hero" className="active">Home</a>
        <a href="#about" data-nav-id="about">About</a>
        <a href="#experience" data-nav-id="experience">Experience</a>
        <a href="#projects" data-nav-id="projects">Projects</a>
        <a href="#services" data-nav-id="services">Services</a>
        <a href="#contact" data-nav-id="contact">Contact</a>
      </div>
      <div className="nav-actions">
        <MagneticButton href="mailto:hello@sonalfernando.com" className="btn btn-primary btn-sm">Let's Talk <span aria-hidden>↗</span></MagneticButton>
        <button id="menuBtn" className="nav-burger" aria-label="Menu" aria-controls="mobileDrawer"><span></span><span></span><span></span></button>
      </div>
    </div>
  </nav>

  <div id="mobileDrawer" className="mobile-drawer mobile-nav">
    <a href="#hero" data-nav-id="hero" className="active">Home</a>
    <a href="#about" data-nav-id="about">About</a>
    <a href="#experience" data-nav-id="experience">Experience</a>
    <a href="#projects" data-nav-id="projects">Projects</a>
    <a href="#services" data-nav-id="services">Services</a>
    <a href="#contact" data-nav-id="contact">Contact</a>
  </div>

  <section id="hero" className="hero">
    <div className="container hero-grid">
      <div className="hero-left">
        <p className="eyebrow hero-badge">Hello, I'm</p>
        <h1 className="hero-title">
                    <span><span>Sonal</span></span>
          <span className="accent"><span>Fernando</span></span>
        </h1>
        <p className="roles"><span>Software Engineer</span><span>Product Builder</span><span>UI/UX Designer</span><span>Innovator</span></p>
        <p className="lede">I build modern, scalable digital products, craft intuitive user experiences, and turn innovative ideas into real-world solutions.</p>
        <div className="cta-row">
          <MagneticButton href="#projects" className="btn btn-primary">View My Work <span aria-hidden>↗</span></MagneticButton>
          <MagneticButton href="#about" className="btn btn-primary">About Me <span aria-hidden>↗</span></MagneticButton>
        </div>
      </div>
      <ParallaxLayer speed={0.2} className="hero-visual">
        <div className="hero-stage">
          <div className="bg-sign" aria-hidden>
            {["$ npm run", "build &&", "deploy ✓"].map((w, li) => (
              <span className="bs-line" key={w}>
                {w.split("").map((ch, i) => (<span className="bs-ch" key={i}>{ch === " " ? "\u00a0" : ch}</span>))}
                {li === 2 && <span className="bs-cursor"></span>}
              </span>
            ))}
          </div>
          <div className="hero-photo-wrap"><img className="hero-photo" src="/assets/portrait-cutout.webp" alt="Sonal Fernando" width={926} height={987} fetchPriority="high" decoding="async" /></div>
        </div>
        <div className="signature" aria-hidden>Sonal Fernando<svg viewBox="0 0 200 12" preserveAspectRatio="none"><path d="M2 9 C 60 2, 130 2, 198 4" fill="none" stroke="#FFC800" strokeWidth="3" strokeLinecap="round"/></svg></div>
      </ParallaxLayer>
    </div>
  </section>

  <section id="about" className="about">
    <div className="container about-grid">
      <div className="about-side">
        <h2 className="about-name">Sonal Fernando</h2>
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
  <section id="experience" className="exp">
    <div className="container">
      <p className="eyebrow">Experience</p>
      <h2 className="exp-title">Where I've <span className="hl">built things</span>.</h2>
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
  <section id="projects" className="proj">
    <div className="container">
      <p className="eyebrow">Projects</p>
      <h2 className="exp-title">Things I've <span className="hl">shipped</span>.</h2>
      <div className="proj-grid">
        {PROJECTS.slice(0, 3).map((p) => (<ProjectCard p={p} key={p.name} />))}
      </div>
      <div className="cta-row proj-more">
        <MagneticButton href="/projects" className="btn btn-primary">View more projects <span aria-hidden>↗</span></MagneticButton>
      </div>
    </div>
  </section>
  <div className="marquee" aria-hidden>
    <div className="marquee-track">
      {[0, 1].map((n) => (
        <div className="marquee-set" key={n}>
          {TECH_ICONS.map((t) => (
            <span className="marquee-item" key={t.name + n}>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="#121826"><path d={t.path} /></svg>
              {t.name !== ".NET" && t.name}
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>

  <section id="services" className="svc">
    <div className="container">
      <p className="eyebrow">Services</p>
      <h2 className="exp-title">What I can <span className="hl">build for you</span>.</h2>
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

  <section id="contact" className="contact">
    <div className="container contact-grid">
      <div className="contact-info">
        <p className="eyebrow">Contact</p>
        <h2 className="exp-title">Let's build something <span className="hl">together</span>.</h2>
        <p className="contact-lead">Have a project in mind, or looking to hire? Send me a message and I'll get back to you.</p>
      <ul className="contact-list">
        <li><Mail size={20} /><div><span>Email</span><a href="mailto:hello@sonalfernando.com">hello@sonalfernando.com</a></div></li>
        <li><Phone size={20} /><div><span>Phone</span><a href="tel:+94710978668">+94 71 097 8668</a></div></li>
        <li><MapPin size={20} /><div><span>Location</span><b>Katunayake, Sri Lanka</b></div></li>
        <li><div><span>Elsewhere</span><div className="social">
          <a href="https://github.com/sonal99x" target="_blank" rel="noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
        </a>
          <a href="https://x.com/sonalshaminda" target="_blank" rel="noreferrer" aria-label="X (Twitter)">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="https://linkedin.com/in/sonal-fernando1" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
        </a>
          <a href="mailto:hello@sonalfernando.com" aria-label="Email">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
        </a>
        </div></div></li>
      </ul>
      </div>
      <div className="contact-card">
        <h3>Send a message</h3>
        <ContactForm />
      </div>
    </div>
  </section>
  <footer className="footer">
    <div className="container footer-top">
      <div className="footer-brand">
        <a href="#hero" className="brand">Sonal <span>Fernando</span></a>
        <p>Full-stack engineer building fast, reliable web products and AI features.</p>
        <div className="social">
          <a href="https://github.com/sonal99x" target="_blank" rel="noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
        </a>
          <a href="https://x.com/sonalshaminda" target="_blank" rel="noreferrer" aria-label="X (Twitter)">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="https://linkedin.com/in/sonal-fernando1" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
        </a>
          <a href="mailto:hello@sonalfernando.com" aria-label="Email">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
        </a>
        </div>
      </div>
      <div className="footer-col">
        <h4>Navigate</h4>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="footer-col">
        <h4>Get in touch</h4>
        <a href="mailto:hello@sonalfernando.com">hello@sonalfernando.com</a>
        <a href="tel:+94710978668">+94 71 097 8668</a>
        <span>Katunayake, Sri Lanka</span>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>© 2026 Sonal Fernando. All rights reserved.</span>
      <a href="#hero">Back to top ↑</a>
    </div>
  </footer>
</div>

  );
}
