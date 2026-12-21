"use client";

import { useEffect } from "react";
import { TECH_ICONS } from "./components/techIcons";
import ProjectCard from "./components/ProjectCard";
import { PROJECTS } from "./data/projects";
import ScrollFX from "./components/LazyScrollFX";
import Footer from "./components/Footer";
import ContactSection from "./components/sections/ContactSection";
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
    const sectionIds = ["hero", "projects", "contact"];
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
        <a href="/about">About</a>
        <a href="/experience">Experience</a>
        <a href="#projects" data-nav-id="projects">Projects</a>
        <a href="/services">Services</a>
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
    <a href="/about">About</a>
    <a href="/experience">Experience</a>
    <a href="#projects" data-nav-id="projects">Projects</a>
    <a href="/services">Services</a>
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
          <MagneticButton href="/about" className="btn btn-primary">About Me <span aria-hidden>↗</span></MagneticButton>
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


  <ContactSection heading="h2" />
  <Footer />
</div>

  );
}