"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
// All animations replay every time the element enters the screen (scrolling up or down).
const ease = [0.22, 1, 0.36, 1];
const vp = { once: false, amount: 0.15 };
const hide = { up: { y: 70 }, down: { y: -70 }, left: { x: -120 }, right: { x: 120 }, zoom: { scale: 0.85 } };
const show = { opacity: 1, x: 0, y: 0, scale: 1 };

// Fade + slide in from "up" (bottom), "down", "left", "right" or "zoom"
export function Reveal({ children, from = "up", delay = 0, className = "", as = "div" }) {
  const M = motion[as];
  return <M data-m className={className} initial={{ opacity: 0, ...hide[from] }} whileInView={show} viewport={vp} transition={{ duration: 0.9, delay, ease }}>{children}</M>;
}

// Split text mask reveal: each word slides up from behind a mask
export function SplitText({ text, accent = "", as = "h2", className = "", delay = 0 }) {
  const M = motion[as];
  const words = [...text.split(" ").filter(Boolean).map((w) => [w, false]), ...accent.split(" ").filter(Boolean).map((w) => [w, true])];
  return (
    <M className={className} aria-label={`${text} ${accent}`.trim()} initial="h" whileInView="s" viewport={vp} variants={{ h: {}, s: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}>
      {words.map(([w, a], i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[.12em]">
            <motion.span data-m className={`inline-block ${a ? "text-brand" : ""}`} variants={{ h: { y: "115%" }, s: { y: 0 } }} transition={{ duration: 0.8, ease }}>{w}</motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </M>
  );
}

// Image mask (clip-path) reveal from "left", "right" or "bottom"
export function ImageReveal({ children, from = "left", className = "" }) {
  const clip = { left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)", bottom: "inset(100% 0% 0% 0%)" }[from];
  return <motion.div data-m className={className} initial={{ clipPath: clip, scale: 1.12 }} whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }} viewport={vp} transition={{ duration: 1.2, ease }}>{children}</motion.div>;
}

// Group of cards that appear one after another
export function Stagger({ children, className = "", gap = 0.12 }) {
  return <motion.div className={className} initial="h" whileInView="s" viewport={vp} variants={{ h: {}, s: { transition: { staggerChildren: gap } } }}>{children}</motion.div>;
}
export function Item({ children, className = "", from = "up" }) {
  return <motion.div data-m className={className} variants={{ h: { opacity: 0, ...hide[from] }, s: show }} transition={{ duration: 0.8, ease }}>{children}</motion.div>;
}

export function Float({ children, className = "", delay = 0 }) {
  return <motion.div data-m className={className} animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}>{children}</motion.div>;
}
export function Line({ className = "" }) {
  return <motion.div data-m className={`origin-left ${className}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={vp} transition={{ duration: 1.4, ease }} />;
}
// Background image that moves slower than the page
export function Parallax({ children, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  return <div ref={ref} className={`overflow-hidden ${className}`}><motion.div data-m style={{ y }} className="absolute inset-0 scale-110">{children}</motion.div></div>;
}

// Elevator-door reveal: two door panels slide apart to show the image/content
export function DoorReveal({ children, className = "" }) {
  const door = "absolute inset-y-0 z-10 w-1/2 bg-ink";
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div data-m className="h-full w-full" initial={{ scale: 1.15 }} whileInView={{ scale: 1 }} viewport={vp} transition={{ duration: 1.4, ease }}>{children}</motion.div>
      <motion.span data-m aria-hidden="true" className={`${door} left-0 border-r border-silver/30`} initial={{ x: "0%" }} whileInView={{ x: "-101%" }} viewport={vp} transition={{ duration: 1.1, ease, delay: 0.15 }} />
      <motion.span data-m aria-hidden="true" className={`${door} right-0 border-l border-silver/30`} initial={{ x: "0%" }} whileInView={{ x: "101%" }} viewport={vp} transition={{ duration: 1.1, ease, delay: 0.15 }} />
    </div>
  );
}
// Little lift floor display that counts up and down
export function FloorIndicator({ className = "" }) {
  const [n, setN] = useState(1), [up, setUp] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setN((v) => { const nv = v + (up ? 1 : -1); if (nv >= 9) setUp(false); if (nv <= 1) setUp(true); return Math.max(1, Math.min(9, nv)); }), 1100);
    return () => clearInterval(t);
  }, [up]);
  return <span aria-hidden="true" className={`inline-flex items-center gap-2 rounded-xl bg-ink px-3 py-1.5 font-mono text-lg font-bold text-brand ${className}`}><span className="text-xs">{up ? "▲" : "▼"}</span>{String(n).padStart(2, "0")}</span>;
}
