import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CalendarDays, Building2, ArrowUpDown, CheckCircle2, Layers } from "lucide-react";
import { Img, Breadcrumb, Heading, ProjectCard, JsonLd } from "@/components/Ui";
import { Reveal, SplitText, Stagger, Item, Parallax } from "@/components/Motion";
import HexGallery from "@/components/HexGallery";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getProjects, getProject, getSettings } from "@/lib/data";
import { siteUrl, waLink, extLink } from "@/lib/settings";
export const revalidate = 60;
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  const title = p.seoTitle || `${p.title} - ${p.location}`;
  const description = p.seoDescription || p.short;
  return { title, description, ...(p.seoKeywords && { keywords: p.seoKeywords }), alternates: { canonical: `/projects/${p.slug}` }, openGraph: { title, description, url: `/projects/${p.slug}`, images: [{ url: p.image, width: 1200, height: 800, alt: p.title }] } };
}
export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const [p, all, st] = await Promise.all([getProject(slug), getProjects(), getSettings()]);
  if (!p) notFound();
  const related = all.filter((x) => x.slug !== p.slug).slice(0, 3);
  const info = [[MapPin, "Location", p.location], [Building2, "Building Type", p.buildingType], [ArrowUpDown, "Elevator Type", p.elevatorType], [CalendarDays, "Completed", p.date]].filter((x) => x[2]);
  const wa = waLink(st, `Hello Lahore Elevators, I saw your project "${p.title}" and want something similar.`);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.description, image: p.image.startsWith("http") ? p.image : `${siteUrl}${p.image}`, locationCreated: p.location, creator: { "@type": "Organization", name: st.companyName } }} />
      <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden bg-ink pb-20 pt-40 text-white">
        <Parallax className="absolute inset-0 -z-10"><Img src={p.image} alt={`${p.title} in ${p.location}`} priority sizes="100vw" /></Parallax>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="wrap w-full"><Reveal from="down"><Breadcrumb light items={[{ name: "Projects", href: "/projects" }, { name: p.title, href: `/projects/${p.slug}` }]} /></Reveal>
          <Reveal from="left" delay={0.1}><p className="t-label mt-6 text-silver">{p.category}{p.sample && " - SAMPLE PROJECT"}</p></Reveal>
          <SplitText as="h1" text={p.title} delay={0.2} className="t-page font-display mt-3 max-w-4xl" />
          <Reveal delay={0.5}><p className="t-sub mt-5 flex items-center gap-2 text-white/90"><MapPin className="text-brand" size={22} />{p.location}</p></Reveal></div>
      </section>
      <section className="wrap relative z-10 -mt-12"><Stagger className="grid gap-5 rounded-[28px] bg-white p-6 shadow-2xl sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
        {info.map(([I, l, v]) => <Item key={l}><div className="flex items-center gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand"><I size={22} /></span><div><p className="t-label text-steel">{l.toUpperCase()}</p><p className="font-semibold">{v}</p></div></div></Item>)}</Stagger></section>
      <section className="section wrap grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div><Heading label="PROJECT OVERVIEW" title="Project" accent="Details" />
          <Reveal from="left"><p className="t-sub text-steel">{p.description}</p></Reveal>
          {p.work?.length > 0 && <Reveal className="mt-10"><h3 className="t-card font-display">Work Completed</h3><ul className="mt-4 space-y-3">{p.work.map((x) => <li key={x} className="t-body flex gap-3 text-steel"><CheckCircle2 size={18} className="mt-1 shrink-0 text-brand" />{x}</li>)}</ul></Reveal>}
          {p.technical && <Reveal className="mt-10 rounded-[28px] bg-white p-7"><h3 className="t-card font-display flex items-center gap-2"><Layers className="text-brand" size={20} />Technical Information</h3><p className="t-body mt-2 whitespace-pre-line text-steel">{p.technical}</p></Reveal>}
          {p.clientName && <p className="t-body mt-8 text-steel">Client: <b className="text-ink">{p.clientName}</b></p>}</div>
        <Reveal from="right" className="self-start lg:sticky lg:top-28"><div className="rounded-[28px] bg-ink p-8 text-white"><h2 className="t-card font-display">Want <span className="text-brand">similar work?</span></h2><p className="t-body mt-3 text-white/70">Tell us about your building and get a free quote.</p>
          <div className="mt-6 flex flex-col gap-3"><Link href="/contact" className="btn btn-brand">Request a Quote</Link><a className="btn btn-line" href={wa} {...extLink(wa)}><WhatsAppIcon size={16} />WhatsApp Us</a></div></div></Reveal>
      </section>
      {p.gallery.length > 0 && <section className="section overflow-hidden bg-white"><div className="wrap"><Heading label="PROJECT PHOTOS" title="Project" accent="Gallery" center /><HexGallery items={p.gallery} /><p className="t-body mt-4 text-center text-steel">Tap a hexagon to see the photo bigger.</p></div></section>}
      {related.length > 0 && <section className="section wrap"><Heading label="MORE WORK" title="Related" accent="Projects" /><Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r, i) => <Item key={r.slug} from={i % 3 === 0 ? "left" : i % 3 === 2 ? "right" : "up"}><ProjectCard p={r} /></Item>)}</Stagger></section>}
    </>
  );
}
