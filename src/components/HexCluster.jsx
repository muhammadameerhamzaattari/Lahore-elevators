"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Img from "./Img";
// 3 photos in hexagon frames. The hexagon windows rotate as you scroll up and down, the photos stay upright.
const hex = { clipPath: "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)" };
const ease = [0.22, 1, 0.36, 1];
const inView = { once: false, amount: 0.2 };

function useSpin(progress, range) {
  return useSpring(useTransform(progress, [0, 1], range), { stiffness: 70, damping: 18 });
}
function Photo({ src, alt, progress, range, pos, delay = 0 }) {
  const rotate = useSpin(progress, range);
  const back = useTransform(rotate, (v) => -v);
  return (
    <motion.div data-m className="absolute" style={{ ...pos, aspectRatio: "1 / 0.866", rotate }} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={inView} transition={{ duration: 0.9, delay, ease }}>
      <div className="absolute inset-0 bg-brand" style={hex}>
        <div className="absolute inset-[3px] overflow-hidden bg-ink" style={hex}>
          <motion.div data-m className="absolute inset-0" style={{ rotate: back, scale: 1.5 }}><Img src={src} alt={alt} sizes="(min-width:1024px) 30vw, 60vw" /></motion.div>
        </div>
      </div>
    </motion.div>
  );
}
function Shape({ progress, range, pos, ring }) {
  const rotate = useSpin(progress, range);
  return (
    <motion.div data-m aria-hidden="true" className="absolute" style={{ ...pos, aspectRatio: "1 / 0.866", rotate }}>
      <div className="absolute inset-0 bg-brand" style={hex}>{ring && <div className="absolute inset-[3px] bg-soft" style={hex} />}</div>
    </motion.div>
  );
}
export default function HexCluster({ images }) {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const [a, b, c] = images;
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[560px]" style={{ aspectRatio: "1 / 0.92" }}>
      <Shape progress={p} range={[0, 120]} pos={{ left: "2%", top: "2%", width: "12%" }} />
      <Shape progress={p} range={[0, -120]} ring pos={{ left: "6%", top: "78%", width: "16%" }} />
      <Photo progress={p} range={[-25, 25]} src={a.src} alt={a.alt} pos={{ left: "0%", top: "15%", width: "56%" }} />
      <Photo progress={p} range={[30, -30]} src={b.src} alt={b.alt} delay={0.15} pos={{ left: "58%", top: "0%", width: "40%" }} />
      <Photo progress={p} range={[-30, 30]} src={c.src} alt={c.alt} delay={0.3} pos={{ left: "48%", top: "56.5%", width: "40%" }} />
    </div>
  );
}
