"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, ArrowRight } from "lucide-react";
import { Icon } from "./Ui";
import { Reveal, SplitText, Stagger, Item } from "./Motion";
import ScrollDoor from "./ScrollDoor";
import { categoryText } from "@/data/categories";
// Services page: one big photo per main category, and the services inside it as an animated bullet list.
const shapes = ["rounded-t-[999px] rounded-b-[36px]", "rounded-tl-[36px] rounded-br-[36px] rounded-tr-[130px] rounded-bl-[130px]", "rounded-[44px]"];
export default function ServicesExplorer({ services, categories }) {
  const [q, setQ] = useState(""), [cat, setCat] = useState("all");
  const shown = useMemo(() => services.filter((s) => (cat === "all" || s.category === cat) && `${s.title} ${s.short}`.toLowerCase().includes(q.toLowerCase())), [services, q, cat]);
  const blocks = categories.map((c, i) => ({ c, i, list: shown.filter((s) => s.category === c.slug) })).filter((b) => b.list.length);
  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter services">
          {[{ slug: "all", title: "All Services" }, ...categories].map((c) => <button key={c.slug} onClick={() => setCat(c.slug)} aria-pressed={cat === c.slug} className={`rounded-full px-4 py-2 text-sm font-medium transition ${cat === c.slug ? "bg-brand text-white" : "bg-white hover:bg-ink hover:text-white"}`}>{c.title.length > 26 ? c.title.split(" ").slice(0, 2).join(" ") : c.title}</button>)}
        </div>
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 lg:w-80"><Search size={16} className="text-steel" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search services" aria-label="Search services" className="w-full bg-transparent text-sm outline-none" /></label>
      </div>
      {!blocks.length && <p className="mt-10 rounded-3xl bg-white p-10 text-center text-steel">No services found. Try another word.</p>}
      {blocks.map(({ c, i, list }, n) => {
        const flip = n % 2 === 1;
        return (
          <section key={c.slug} id={c.slug} aria-labelledby={`h-${c.slug}`} className="scroll-mt-28 border-b border-line py-14 last:border-0 lg:py-20">
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={`lg:sticky lg:top-28 ${flip ? "lg:order-2" : ""}`}>
                <Reveal from={flip ? "right" : "left"}>
                  <div className="relative mx-auto max-w-md lg:max-w-none">
                    <ScrollDoor src={c.image} alt={`${c.title} - elevator and lift services in Lahore and Pakistan`} sizes="(min-width:1024px) 45vw, 90vw" className={`aspect-[4/5] bg-ink shadow-2xl ${shapes[i % 3]}`} />
                    <div className="glass-dark absolute -bottom-5 left-5 z-20 flex items-center gap-3 rounded-2xl px-4 py-3 text-white sm:left-8">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand"><Icon name={c.icon} size={22} /></span>
                      <span><span className="font-display block text-2xl font-extrabold leading-none">{list.length}</span><span className="text-xs text-white/70">{list.length === 1 ? "service" : "services"}</span></span>
                    </div>
                  </div>
                </Reveal>
              </div>
              <div className="pt-4 lg:pt-0">
                <Reveal from={flip ? "left" : "right"}><p className="t-label flex items-center gap-3 text-brand"><span className="h-px w-10 bg-brand" />CATEGORY {String(i + 1).padStart(2, "0")}</p></Reveal>
                <SplitText as="h2" text={c.title} className="t-section font-display mt-3" />
                <Reveal delay={0.2}><p className="t-body mt-4 text-steel">{c.short} {categoryText[c.slug]}</p></Reveal>
                <Stagger gap={0.07} className="mt-8 divide-y divide-line overflow-hidden rounded-[28px] border border-line bg-white shadow-sm">
                  {list.map((s) => (
                    <Item key={s.slug} from={flip ? "left" : "right"}>
                      <Link href={`/services/${s.slug}`} className="group flex items-start gap-4 p-4 transition hover:bg-soft sm:p-5">
                        <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-brand transition duration-300 group-hover:scale-150" />
                        <span className="min-w-0 flex-1"><span className="font-display block text-base font-bold transition group-hover:text-brand sm:text-lg">{s.title}</span><span className="t-body mt-0.5 block text-sm text-steel">{s.short}</span></span>
                        <ArrowUpRight size={18} className="mt-1 shrink-0 text-silver transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-brand" />
                      </Link>
                    </Item>
                  ))}
                </Stagger>
                <Reveal delay={0.1} className="mt-6"><Link href="/contact" className="btn btn-brand">Get a Quote <ArrowRight size={16} /></Link></Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}