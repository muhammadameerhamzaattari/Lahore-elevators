"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Img } from "./Ui";

// Elevator doors tied to scroll position:
// closed -> opening -> fully open when the image is centred on screen -> closing as it leaves.
// progress 0.5 = element centre is exactly at the viewport centre.
export default function ScrollDoor({ src, alt, sizes, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // [closed, fully open starts, fully open ends, closed] - widen the middle two numbers to keep doors open longer
  const raw = useTransform(scrollYProgress, [0.18, 0.38, 0.62, 0.82], [0, 1, 1, 0]);
  const open = useSpring(raw, { stiffness: 140, damping: 26, mass: 0.5 });
  const left = useTransform(open, [0, 1], ["0%", "-101%"]);
  const right = useTransform(open, [0, 1], ["0%", "101%"]);
  const zoom = useTransform(open, [0, 1], [1.12, 1]);

  const door = "absolute top-0 h-full w-1/2 will-change-transform";
  return (
    <div ref={ref} className={`relative isolate overflow-hidden ${className}`}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: zoom }}>
        <Img src={src} alt={alt} sizes={sizes} />
      </motion.div>

      {!reduce && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          <motion.div className={`${door} left-0 border-r border-black/30 bg-gradient-to-r from-[#8f9aa7] via-[#dde3ea] to-[#7f8996]`} style={{ x: left }}>
            <span className="absolute inset-y-0 right-0 w-px bg-white/60" />
          </motion.div>
          <motion.div className={`${door} right-0 border-l border-black/30 bg-gradient-to-l from-[#8f9aa7] via-[#dde3ea] to-[#7f8996]`} style={{ x: right }}>
            <span className="absolute inset-y-0 left-0 w-px bg-white/60" />
          </motion.div>
        </div>
      )}
    </div>
  );
}