"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Icon } from "./Ui";
import { categoryText } from "@/data/categories";

const ease = [0.22, 1, 0.36, 1];
const sizes = "(min-width:1024px) 360px, 300px";
const lastResort = "/images/images\elevator-company-lahore-hero.webp"; // shown only if every other path fails
const shapes = [
  "rounded-[28px_56px_28px_56px]",
  "rounded-[56px_28px_56px_28px]",
  "rounded-[40px]",
  "rounded-[56px_56px_28px_28px]",
  "rounded-[28px_28px_56px_56px]",
  "rounded-[56px_20px_56px_20px]",
];

// Paths tried in order. The root /public path is included in case the file was placed there.
const candidates = (c) => {
  const file = c.image ? c.image.split("/").pop() : "";
  return [...new Set([c.image, `/images/categories/${c.slug}.jpg`, `/images/categories/${c.slug}.webp`, `/images/categories/${c.slug}.png`, file && `/${file}`, lastResort].filter(Boolean))];
};

function Card({ c, i, count, src, onError }) {
  const shape = shapes[i % shapes.length];
  return (
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:ml-0 lg:mr-auto">
      <div aria-hidden="true" className={`absolute inset-0 translate-x-3 translate-y-3 border-2 border-brand/40 ${shape}`} />
      <div className={`relative aspect-[4/3] overflow-hidden bg-ink shadow-xl ${shape}`}>
        <Image key={src} src={src} alt={`${c.title} - elevator services in Lahore`} fill sizes={sizes} loading="eager" onError={onError} className="object-cover" />
      </div>
      <div className="glass-dark absolute -bottom-4 left-4 flex items-center gap-2.5 rounded-2xl px-3 py-2 text-white">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand"><Icon name={c.icon} size={18} /></span>
        {count > 0 && <span className="pr-1 text-xs leading-tight"><span className="font-display block text-lg font-extrabold leading-none">{count}</span>{count === 1 ? "service" : "services"}</span>}
      </div>
    </div>
  );
}

function Detail({ c, i, list, src, onError }) {
  return (
    <div>
      <Card c={c} i={i} count={list.length} src={src} onError={onError} />
      <p className="t-body mt-9 text-steel">{categoryText[c.slug]}</p>
      {list.length > 0 && (
        <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
          {list.map((s, n) => (
            <motion.li key={s.slug} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + n * 0.04, duration: 0.4, ease }}>
              <Link href={`/services/${s.slug}`} className="group flex items-start gap-2.5 py-1.5 text-sm font-medium text-deep transition hover:text-brand">
                <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand transition group-hover:scale-150" />{s.title}
              </Link>
            </motion.li>
          ))}
        </ul>
      )}
      <Link href={`/services#${c.slug}`} className="btn btn-dark mt-5 !px-5 !py-2.5">View Details <ArrowRight size={15} /></Link>
    </div>
  );
}

export default function HomeServices({ categories, services }) {
  const [active, setActive] = useState(0); // desktop: hovered row
  const [open, setOpen] = useState(0);     // mobile: opened row
  const [bad, setBad] = useState([]);      // image paths that failed to load
  const lists = categories.map((c) => services.filter((s) => s.category === c.slug));
  const ac = categories[active];

  // First candidate that has not failed. Repeated errors for the same path change nothing.
  const srcOf = (c) => { const list = candidates(c); return list.find((p) => !bad.includes(p)) || lastResort; };
  const failed = (c) => () => { const p = srcOf(c); if (p !== lastResort) setBad((b) => (b.includes(p) ? b : [...b, p])); };

  return (
    <div className="relative grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* Preload every category image once, so hovering never waits for a download */}
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0">
        {categories.map((c) => (
          <div key={`${c.slug}-${srcOf(c)}`} className="relative h-px w-px">
            <Image src={srcOf(c)} alt="" fill sizes={sizes} loading="eager" onError={failed(c)} />
          </div>
        ))}
      </div>

      <ul className="border-t border-line">
        {categories.map((c, i) => {
          const on = active === i, expanded = open === i;
          return (
            <li key={c.slug} className="border-b border-line">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => { setActive(i); setOpen(expanded ? -1 : i); }}
                aria-expanded={expanded}
                aria-controls={`svc-${c.slug}`}
                className="group relative flex w-full items-center gap-4 py-5 text-left sm:gap-6 lg:py-6"
              >
                <span className={`font-display text-xs font-bold tracking-widest transition ${expanded ? "text-brand" : "text-steel/60"} ${on ? "lg:text-brand" : "lg:text-steel/60"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`min-w-0 flex-1 font-display text-xl font-extrabold leading-tight transition-all duration-500 sm:text-2xl xl:text-3xl ${expanded ? "text-ink" : "text-ink/40"} ${on ? "lg:translate-x-3 lg:text-ink" : "lg:translate-x-0 lg:text-ink/40"}`}>
                  {c.title}<span className={`text-brand ${expanded ? "" : "hidden"} ${on ? "lg:inline" : "lg:hidden"}`}>.</span>
                </span>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition duration-300 ${expanded ? "border-brand bg-brand text-white" : "border-line text-steel"} ${on ? "lg:border-brand lg:bg-brand lg:text-white" : "lg:border-line lg:bg-transparent lg:text-steel"}`}>
                  <Plus size={18} className={`transition duration-300 lg:hidden ${expanded ? "rotate-45" : ""}`} />
                  <ArrowUpRight size={18} className="hidden lg:block" />
                </span>
                <span aria-hidden="true" className={`absolute -bottom-px left-0 h-px w-full origin-left bg-brand transition-transform duration-500 ${expanded ? "scale-x-100" : "scale-x-0"} ${on ? "lg:scale-x-100" : "lg:scale-x-0"}`} />
              </button>

              {/* Mobile / tablet accordion */}
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div id={`svc-${c.slug}`} key="panel" className="overflow-hidden lg:hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }}>
                    <div className="pb-9 pt-2"><Detail c={c} i={i} list={lists[i]} src={srcOf(c)} onError={failed(c)} /></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* Desktop preview */}
      <div className="hidden lg:sticky lg:top-28 lg:block">
        <AnimatePresence mode="wait">
          <motion.div key={ac.slug} data-m initial={{ opacity: 0, x: 40, rotate: 3, scale: 0.92 }} animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }} exit={{ opacity: 0, x: -30, scale: 0.95 }} transition={{ duration: 0.45, ease }}>
            <Detail c={ac} i={active} list={lists[active]} src={srcOf(ac)} onError={failed(ac)} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}