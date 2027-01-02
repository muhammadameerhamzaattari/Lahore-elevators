import Link from "next/link";
import { ChevronRight, ArrowUpRight, MapPin, Star, Quote, HardHat, Wrench, RefreshCw, Building2, Accessibility, ChevronsUp } from "lucide-react";
import { siteUrl } from "@/lib/settings";
import Img from "./Img";
import { Reveal, SplitText, Parallax } from "./Motion";
export { Img };
const icons = { HardHat, Wrench, RefreshCw, Building2, Accessibility, ChevronsUp };
export const Icon = ({ name, ...p }) => { const I = icons[name] || Building2; return <I {...p} />; };
export const JsonLd = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
export function Breadcrumb({ items, light }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1 text-sm ${light ? "text-white/80" : "text-steel"}`}>
        {all.map((c, i) => (<span key={c.href} className="flex items-center gap-1">{i > 0 && <ChevronRight size={14} />}{i < all.length - 1 ? <Link href={c.href} className="hover:text-brand">{c.name}</Link> : <span aria-current="page">{c.name}</span>}</span>))}
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: siteUrl + c.href })) }} />
    </>
  );
}
export const Heading = ({ label, title, accent = "", light, center, className = "" }) => (
  <div className={`mb-10 max-w-3xl sm:mb-14 ${center ? "mx-auto text-center" : ""} ${className}`}>
    <Reveal from="left"><p className={`t-label mb-4 flex items-center gap-3 text-brand ${center ? "justify-center" : ""}`}><span className="h-px w-10 bg-brand" />{label}</p></Reveal>
    <SplitText text={title} accent={accent} className={`t-section font-display ${light ? "text-white" : "text-ink"}`} />
  </div>
);
export function PageHero({ title, accent = "", text, image, crumbs }) {
  return (
    <section className="relative isolate flex min-h-[58vh] items-end overflow-hidden bg-ink pb-14 pt-40 text-white sm:pb-20">
      <Parallax className="absolute inset-0 -z-10"><Img src={image} alt="" priority sizes="100vw" /></Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30" />
      <div className="wrap w-full"><Reveal from="down"><Breadcrumb items={crumbs} light /></Reveal>
        <SplitText as="h1" text={title} accent={accent} className="t-page font-display mt-5 max-w-4xl" />
        {text && <Reveal delay={0.3}><p className="t-sub mt-4 max-w-2xl text-white/80">{text}</p></Reveal>}</div>
    </section>
  );
}
const Card = "group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white transition duration-300 hover:-translate-y-2 hover:border-brand hover:shadow-2xl";
export const ServiceCard = ({ s, n, cat }) => (
  <Link href={`/services/${s.slug}`} className={Card}>
    <div className="relative aspect-[16/11] overflow-hidden"><div className="absolute inset-0 transition duration-700 group-hover:scale-110"><Img src={s.image} alt={`${s.title} in Lahore and Pakistan`} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
      {cat && <span className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white transition group-hover:rotate-12"><Icon name={cat.icon} size={22} /></span>}
      {n && <span className="absolute bottom-3 right-4 font-display text-4xl font-extrabold text-white/40">{String(n).padStart(2, "0")}</span>}</div>
    <div className="flex flex-1 flex-col p-6"><h3 className="t-card font-display">{s.title}</h3><p className="t-body mt-2 flex-1 text-steel">{s.short}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">View Details <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-1" /></span></div>
  </Link>
);
export const ElevatorCard = ({ e }) => (
  <Link href={`/elevators/${e.slug}`} className={Card}>
    <div className="relative aspect-[4/3] overflow-hidden"><div className="absolute inset-0 transition duration-700 group-hover:scale-110"><Img src={e.image} alt={`${e.title} in Pakistan`} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" /></div><div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" /></div>
    <div className="flex flex-1 flex-col p-6"><h3 className="t-card font-display">{e.title}</h3><p className="t-body mt-2 flex-1 text-steel">{e.short}</p>
      {e.applications?.length > 0 && <p className="mt-3 text-xs font-semibold text-brand">Used in: {e.applications.slice(0, 3).join(", ")}</p>}
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">View Details <ArrowUpRight size={16} className="transition group-hover:translate-x-1" /></span></div>
  </Link>
);
export const ProjectCard = ({ p, tall }) => (
  <Link href={`/projects/${p.slug}`} className="group relative block h-full overflow-hidden rounded-[28px] bg-ink">
    <div className={`relative w-full overflow-hidden ${tall ? "aspect-[4/5] sm:aspect-auto sm:h-full sm:min-h-[420px]" : "aspect-[4/3]"}`}><div className="absolute inset-0 transition duration-700 group-hover:scale-110"><Img src={p.image} alt={`${p.title} - ${p.category} in ${p.location}`} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent transition group-hover:from-brand/90" /></div>
    <div className="absolute inset-x-0 bottom-0 p-6 text-white"><p className="t-label text-silver group-hover:text-white">{p.category}</p>
      <h3 className="t-card font-display mt-1">{p.title}</h3>
      <p className="mt-2 flex items-center gap-1 text-sm text-white/80"><MapPin size={14} />{p.location}</p></div>
    <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition duration-300 group-hover:rotate-45 group-hover:bg-ink group-hover:text-white"><ArrowUpRight size={18} /></span>
  </Link>
);
export const Stars = ({ n, size = 18 }) => <span className="flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} className={i <= n ? "fill-brand text-brand" : "text-silver"} />)}</span>;
export const ReviewCard = ({ r }) => (
  <figure className="relative flex h-full flex-col rounded-[28px] border border-line bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-brand hover:shadow-2xl">
    <Quote className="absolute right-6 top-6 text-brand/15" size={48} />
    <Stars n={r.rating} />
    <blockquote className="t-body mt-4 flex-1 text-steel">&ldquo;{r.message}&rdquo;</blockquote>
    <figcaption className="mt-6 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-ink font-display text-lg text-brand">{r.name.charAt(0).toUpperCase()}</span><span><span className="block font-semibold">{r.name}</span><span className="text-xs text-steel">{[r.projectType, r.city].filter(Boolean).join(" - ")}</span></span></figcaption>
  </figure>
);
