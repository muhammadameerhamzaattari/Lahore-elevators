"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Img from "./Img";
// Organic shapes for the About page: morphing blob, leaf and arch. Photos move slowly inside their shapes as you scroll.
const ease = [0.22, 1, 0.36, 1];
const vp = { once: false, amount: 0.2 };
const blobs = ["60% 40% 30% 70% / 60% 30% 70% 40%", "30% 60% 70% 40% / 50% 60% 30% 60%", "50% 50% 40% 60% / 30% 40% 70% 70%", "60% 40% 30% 70% / 60% 30% 70% 40%"];
const leaf = "0% 100% 0% 100%";
const arch = "999px 999px 28px 28px";

// Photo that drifts up and down inside its shape while scrolling
function Pic({ src, alt, sizes = "(min-width:1024px) 30vw, 60vw" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return <div ref={ref} className="absolute inset-0 overflow-hidden"><motion.div data-m className="absolute inset-0" style={{ y, scale: 1.25 }}><Img src={src} alt={alt} sizes={sizes} /></motion.div></div>;
}

// "Who we are": big morphing blob + swinging leaf + rising arch
export function BlobCollage({ images }) {
  const ref = useRef(null), reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const swing = useSpring(useTransform(p, [0, 1], [-18, 18]), { stiffness: 70, damping: 18 });
  const back = useTransform(swing, (v) => -v);
  const spin = useSpring(useTransform(p, [0, 1], [0, 160]), { stiffness: 60, damping: 20 });
  const [a, b, c] = images;
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[540px]" style={{ aspectRatio: "1 / 1.1" }}>
      <motion.div data-m aria-hidden="true" className="absolute border-2 border-brand/60" style={{ left: "-3%", top: "-2%", width: "24%", aspectRatio: "1", borderRadius: blobs[1], rotate: spin }} />
      <motion.div data-m aria-hidden="true" className="absolute bg-brand" style={{ left: "4%", top: "76%", width: "17%", aspectRatio: "1", borderRadius: leaf, rotate: spin }} />

      <motion.div data-m className="absolute" style={{ left: "0%", top: "5.5%", width: "70%", aspectRatio: "1 / 1.05" }} initial={{ opacity: 0, scale: 0.6, x: -60 }} whileInView={{ opacity: 1, scale: 1, x: 0 }} viewport={vp} transition={{ duration: 1, ease }}>
        <motion.div className="absolute inset-0 overflow-hidden bg-ink shadow-2xl" style={{ borderRadius: blobs[0] }} animate={reduce ? undefined : { borderRadius: blobs }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}><Pic src={a.src} alt={a.alt} /></motion.div>
      </motion.div>

      <motion.div data-m className="absolute" style={{ left: "64%", top: "0%", width: "36%", aspectRatio: "1" }} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={vp} transition={{ duration: 0.9, delay: 0.2, ease }}>
        <motion.div data-m className="absolute inset-0 overflow-hidden bg-ink shadow-2xl ring-[5px] ring-soft" style={{ borderRadius: leaf, rotate: swing }}>
          <motion.div data-m className="absolute inset-0" style={{ rotate: back, scale: 1.5 }}><Img src={b.src} alt={b.alt} sizes="(min-width:1024px) 20vw, 40vw" /></motion.div>
        </motion.div>
      </motion.div>

      <motion.div data-m className="absolute" style={{ left: "58%", top: "51%", width: "38%", aspectRatio: "3 / 4" }} initial={{ opacity: 0, y: 90 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 1, delay: 0.4, ease }}>
        <div className="absolute inset-0 overflow-hidden bg-ink shadow-2xl ring-[6px] ring-soft" style={{ borderRadius: arch }}><Pic src={c.src} alt={c.alt} sizes="(min-width:1024px) 20vw, 40vw" /></div>
      </motion.div>
    </div>
  );
}

// "Materials and expertise": three arches of different heights that rise one after another
export function ArchTrio({ items }) {
  const lift = ["mt-10", "mt-0", "mt-16"];
  return (
    <motion.div className="mx-auto grid w-full max-w-[560px] grid-cols-3 gap-3 pb-2 sm:gap-5" initial="h" whileInView="s" viewport={vp} variants={{ h: {}, s: { transition: { staggerChildren: 0.18 } } }}>
      {items.map((it, i) => (
        <motion.figure data-m key={it.src} className={`relative transition duration-300 hover:-translate-y-2 ${lift[i % 3]}`} variants={{ h: { opacity: 0, y: 110 }, s: { opacity: 1, y: 0 } }} transition={{ duration: 0.9, ease }}>
          <div className="relative aspect-[3/5] overflow-hidden bg-ink shadow-xl ring-4 ring-white" style={{ borderRadius: arch }}>
            <Pic src={it.src} alt={it.alt} sizes="(min-width:1024px) 15vw, 30vw" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-2 pb-4 pt-14 text-center"><figcaption className="font-display text-xs leading-tight text-white sm:text-base">{it.label}</figcaption></div>
          </div>
        </motion.figure>
      ))}
    </motion.div>
  );
}
