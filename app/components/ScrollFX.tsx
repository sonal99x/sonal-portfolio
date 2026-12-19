"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const REVEAL = [
  ".svc .eyebrow, .exp .eyebrow, .proj .eyebrow, .contact .eyebrow, .contact-lead",
  ".svc-card",
  ".proj-card",
  ".exp-item",
  ".contact-list li",
  ".contact-card",
  ".footer-brand, .footer-col",
];

export default function ScrollFX() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // smooth, inertia-based scrolling that stays in sync with ScrollTrigger
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href") || "";
      const target = id.length > 1 ? document.querySelector(id) : null;
      if (id === "#hero" || id === "#") { e.preventDefault(); lenis.scrollTo(0, { duration: 1.4 }); return; }
      if (target) { e.preventDefault(); lenis.scrollTo(target as HTMLElement, { offset: -70, duration: 1.4 }); }
    };
    document.addEventListener("click", onAnchor);

    // split headings into words so each one can rise out of a mask
    const headingRestore: Array<[HTMLElement, string]> = [];
    const headingWords: HTMLElement[][] = [];
    document.querySelectorAll<HTMLElement>(".exp-title").forEach((h) => {
      headingRestore.push([h, h.innerHTML]);
      const words: HTMLElement[] = [];
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            (child.textContent || "").split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
              const mask = document.createElement("span");
              mask.style.cssText = "display:inline-block;clip-path:inset(-0.1em -0.1em -0.25em -0.1em);vertical-align:top";
              const inner = document.createElement("span");
              inner.style.cssText = "display:inline-block;transform:translateY(115%)";
              inner.textContent = part;
              mask.appendChild(inner);
              words.push(inner);
              frag.appendChild(mask);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
        });
      };
      walk(h);
      headingWords.push(words);
    });

    // split About paragraphs into characters so they can be revealed on scroll
    const restore: Array<[HTMLElement, string]> = [];
    const chars: HTMLElement[] = [];
    const split = (node: Node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.textContent || "";
          const frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(" "));
              return;
            }
            const word = document.createElement("span");
            word.style.display = "inline-block";
            word.style.whiteSpace = "nowrap";
            Array.from(part).forEach((ch) => {
              const c = document.createElement("span");
              c.textContent = ch;
              c.style.opacity = "0.14";
              chars.push(c);
              word.appendChild(c);
            });
            frag.appendChild(word);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          split(child);
        }
      });
    };
    document.querySelectorAll<HTMLElement>(".about-copy p").forEach((p) => {
      restore.push([p, p.innerHTML]);
      p.setAttribute("aria-label", p.textContent || "");
      split(p);
    });

    const ctx = gsap.context(() => {
      if (chars.length) {
        gsap.to(chars, {
          opacity: 1,
          ease: "none",
          stagger: { each: 0.02 },
          scrollTrigger: { trigger: ".about-copy", start: "top 82%", end: "bottom 62%", scrub: 0.6 },
        });
      }

      // headings: words rise out of a mask
      headingWords.forEach((words) => {
        if (!words.length) return;
        gsap.to(words, {
          yPercent: 0,
          y: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.07,
          scrollTrigger: { trigger: words[0].parentElement, start: "top 90%", once: true },
        });
      });

      // hero content eases away as you leave it
      if (document.querySelector("#hero .hero-grid")) {
        gsap.to("#hero .hero-grid", {
          y: -70,
          opacity: 0.15,
          scale: 0.97,
          ease: "none",
          scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
        });
      }

      // nav slides away while scrolling down, returns on scroll up
      const nav = document.querySelector<HTMLElement>(".site-nav");
      if (nav) {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const hide = self.direction === 1 && self.scroll() > 420;
            nav.classList.toggle("nav-hidden", hide);
          },
        });
      }

      // experience: a yellow line draws along each role as it passes
      gsap.utils.toArray<HTMLElement>(".exp-item").forEach((item) => {
        gsap.fromTo(item, { "--p": 0 }, { "--p": 1, ease: "none", scrollTrigger: { trigger: item, start: "top 80%", end: "top 35%", scrub: true } });
      });

      // marquee speeds up with scroll velocity
      const track = document.querySelector<HTMLElement>(".marquee-track");
      const anim = track?.getAnimations()[0];
      let rate = 1;
      const spin = () => {
        if (!anim) return;
        const v = Math.abs(lenis.velocity || 0) * 60;
        const target = 1 + Math.min(v / 260, 6);
        rate += (target - rate) * 0.08;
        anim.playbackRate = rate;
      };
      gsap.ticker.add(spin);

      // 3D tilt on cards (mouse devices only)
      if (window.matchMedia("(hover: hover)").matches) {
        gsap.utils.toArray<HTMLElement>(".svc-card, .proj-card").forEach((card) => {
          const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
          const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });
          const ty = gsap.quickTo(card, "y", { duration: 0.5, ease: "power3.out" });
          gsap.set(card, { transformPerspective: 900 });
          card.addEventListener("mousemove", (e) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            ry(px * 7);
            rx(-py * 7);
            ty(-6);
          });
          card.addEventListener("mouseleave", () => { rx(0); ry(0); ty(0); });
        });
      }

      // scroll progress bar
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.2 },
      });

      // staggered reveals as sections scroll into view
      REVEAL.forEach((sel) => {
        if (!document.querySelector(sel)) return;
        gsap.set(sel, { opacity: 0, y: 34 });
        ScrollTrigger.batch(sel, {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity" }),
        });
      });

      // parallax: project screenshots drift inside their frames
      gsap.utils.toArray<HTMLElement>(".proj-thumb img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7 },
          { yPercent: 7, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });

      // parallax: hero background drifts slower than the page
      if (document.querySelector("#hero .hero-grid, #hero")) {
        gsap.to(".hero-bg", {
          yPercent: -14,
          ease: "none",
          scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
        });
      }

      // parallax: about portrait floats against scroll
      if (document.querySelector(".about-visual")) {
        gsap.fromTo(
          ".about-visual",
          { y: 36 },
          { y: -36, ease: "none", scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: true } }
        );
      }
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      document.removeEventListener("click", onAnchor);
      lenis.destroy();
      headingRestore.forEach(([el, html]) => { el.innerHTML = html; });
      restore.forEach(([el, html]) => { el.innerHTML = html; el.removeAttribute("aria-label"); });
    };
  }, []);

  return <div className="scroll-progress" aria-hidden />;
}
