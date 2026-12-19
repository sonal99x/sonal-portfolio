"use client";

import { useRef, ReactNode, MouseEvent } from "react";
import { motion, useScroll, useTransform, useReducedMotion, MotionStyle } from "framer-motion";

/* ------------------------------------------------------------------ */
/* ParallaxBlobs — layered background gradient blobs that drift at    */
/* different speeds as the page scrolls. Idiomatic Framer Motion      */
/* scroll-linked parallax via useScroll + useTransform.                */
/* ------------------------------------------------------------------ */
export function ParallaxBlobs() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  const yFast = useTransform(scrollY, [0, 1600], [0, reduce ? 0 : 340]);
  const ySlow = useTransform(scrollY, [0, 1600], [0, reduce ? 0 : -160]);
  const yMid = useTransform(scrollY, [0, 1600], [0, reduce ? 0 : 90]);
  const rotate = useTransform(scrollY, [0, 2400], [0, reduce ? 0 : 40]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }} aria-hidden>
      <motion.div
        style={{
          position: "absolute",
          top: "-14%",
          right: "-8%",
          width: "58%",
          height: "70%",
          background: "radial-gradient(ellipse at center, rgba(255,204,0,.22), transparent 70%)",
          filter: "blur(2px)",
          y: ySlow,
        }}
      />
      <motion.div
        style={{
          position: "absolute",
          top: "18%",
          left: "-12%",
          width: "42%",
          height: "50%",
          background: "radial-gradient(ellipse at center, rgba(255,214,51,.18), transparent 72%)",
          y: yFast,
          rotate,
        }}
      />
      <motion.div
        style={{
          position: "absolute",
          top: "58%",
          right: "6%",
          width: "34%",
          height: "40%",
          background: "radial-gradient(ellipse at center, rgba(255,196,0,.12), transparent 72%)",
          y: yMid,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.5,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ParallaxLayer — generic wrapper that moves its children vertically  */
/* relative to their own scroll progress. Used for the hero portrait.  */
/* ------------------------------------------------------------------ */
export function ParallaxLayer({
  children,
  speed = 0.25,
  className,
  style,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  style?: MotionStyle;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-60 * speed, 60 * speed]);

  return (
    <motion.div ref={ref} className={className} style={{ ...style, y }}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* HoverLift — wraps cards (project / skill / stat) with a designed    */
/* hover + tap micro-interaction: lift, slight scale, shadow growth.   */
/* ------------------------------------------------------------------ */
export function HoverLift({
  children,
  className,
  style,
  lift = 8,
  scale = 1.015,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  lift?: number;
  scale?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      whileHover={reduce ? undefined : { y: -lift, scale, transition: { type: "spring", stiffness: 300, damping: 22 } }}
      whileTap={reduce ? undefined : { scale: 0.99 }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* IconTile — icon boxes with a subtle hover rotate + scale "pop".     */
/* ------------------------------------------------------------------ */
export function IconTile({
  children,
  style,
}: {
  children: ReactNode;
  style?: React.CSSProperties;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      style={style}
      whileHover={reduce ? undefined : { scale: 1.12, rotate: -6, transition: { type: "spring", stiffness: 320, damping: 14 } }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* MagneticButton — CTA buttons that subtly follow the cursor within   */
/* their own bounds, plus a designed press/hover response.             */
/* ------------------------------------------------------------------ */
export function MagneticButton({
  href,
  children,
  style,
  className,
  target,
  rel,
}: {
  href: string;
  children: ReactNode;
  style?: React.CSSProperties;
  className?: string;
  target?: string;
  rel?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${relX * 0.18}px, ${relY * 0.28}px)`;
  };
  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0,0)";
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      className={className}
      style={{ ...style, transition: "transform .35s cubic-bezier(.2,.8,.2,1)" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={reduce ? undefined : { scale: 1.035 }}
      whileTap={reduce ? undefined : { scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
}

/* ------------------------------------------------------------------ */
/* FadeIn — small helper for whileInView entrance choreography that    */
/* isn't scroll-triggered by GSAP (used for one-off elements).         */
/* ------------------------------------------------------------------ */
export function FadeIn({
  children,
  delay = 0,
  y = 18,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? undefined : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
