import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { PageHero, Heading, ProjectCard, JsonLd, Img } from "@/components/Ui";
import { Reveal, Stagger, Item, DoorReveal } from "@/components/Motion";
import Faq from "@/components/Faq";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { categories } from "@/data/categories";
import { faqs } from "@/data/faq";
import { getService, getServices, getProjects, getSettings } from "@/lib/data";
import { siteUrl, waLink, extLink } from "@/lib/settings";
import ScrollDoor from "@/components/ScrollDoor";

export const revalidate = 60;
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return {};
  const title = s.seoTitle || `${s.title} in Lahore & Pakistan`;
  const description = s.seoDescription || `${s.short} Request a free quote from Lahore Elevators.`;
  return { title, description, ...(s.seoKeywords && { keywords: s.seoKeywords }), alternates: { canonical: `/services/${s.slug}` }, openGraph: { title, description, url: `/services/${s.slug}`, images: [{ url: s.image, width: 1200, height: 800, alt: s.title }] } };
}
export default async function ServicePage({ params }) {
  const { slug } = await params;
  const [s, all, projects, st] = await Promise.all([getService(slug), getServices(), getProjects(), getSettings()]);
  if (!s) notFound();
  const cat = categories.find((c) => c.slug === s.category);
  const related = all.filter((x) => x.category === s.category && x.slug !== s.slug).slice(0, 8);
  const box = (t, a, from) => <Item from={from}><div className="h-full rounded-[28px] bg-white p-7"><h2 className="t-card font-display">{t}</h2><ul className="mt-4 space-y-3">{a.map((x) => <li key={x} className="t-body flex gap-3 text-steel"><CheckCircle2 size={18} className="mt-1 shrink-0 text-brand" />{x}</li>)}</ul></div></Item>;
  const wa = waLink(st, `Hello Lahore Elevators, I need ${s.title}.`);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, serviceType: s.title, description: s.description, image: s.image.startsWith("http") ? s.image : `${siteUrl}${s.image}`, areaServed: { "@type": "Country", name: "Pakistan" }, provider: { "@type": "Organization", name: st.companyName, url: siteUrl } }} />
      <PageHero title={s.title} text={s.short} image={s.image} crumbs={[{ name: "Services", href: "/services" }, { name: s.title, href: `/services/${s.slug}` }]} />
      <section className="section wrap grid items-center gap-12 lg:grid-cols-2">
        <div><Heading label={(cat?.title || "SERVICE").toUpperCase()} title="About This" accent="Service" /><Reveal from="left"><p className="t-sub text-steel">{s.description}</p></Reveal></div>
<ScrollDoor src={s.image} alt={`${s.title} by Lahore Elevators`} sizes="(min-width:1024px) 50vw, 90vw" className="aspect-[4/3] rounded-[32px]" />
      </section>
      <section className="bg-soft pb-20"><Stagger className="wrap grid gap-6 md:grid-cols-3">{box("Benefits", s.benefits || [], "left")}{box("Applications", s.applications || [], "up")}{box("Suitable Buildings", s.buildingTypes || [], "right")}</Stagger></section>
      {related.length > 0 && <section className="section wrap pt-0"><div className="mx-auto max-w-3xl"><Heading label={`MORE IN ${(cat?.title || "THIS CATEGORY").toUpperCase()}`} title="Related" accent="Services" />
        <Stagger gap={0.07} className="divide-y divide-line overflow-hidden rounded-[28px] border border-line bg-white shadow-sm">{related.map((x, i) => <Item key={x.slug} from={i % 2 ? "right" : "left"}><Link href={`/services/${x.slug}`} className="group flex items-start gap-4 p-4 transition hover:bg-soft sm:p-5"><span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-brand transition duration-300 group-hover:scale-150" /><span className="min-w-0 flex-1"><span className="font-display block text-base font-bold transition group-hover:text-brand sm:text-lg">{x.title}</span><span className="t-body mt-0.5 block text-sm text-steel">{x.short}</span></span><ArrowUpRight size={18} className="mt-1 shrink-0 text-silver transition duration-300 group-hover:translate-x-1 group-hover:text-brand" /></Link></Item>)}</Stagger>
        <Reveal className="mt-6 text-center"><Link href="/services" className="btn btn-dark">View All Services</Link></Reveal></div></section>}
      {projects.length > 0 && <section className="section bg-white"><div className="wrap"><Heading label="OUR WORK" title="Recent" accent="Projects" /><Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.slice(0, 3).map((p) => <Item key={p.slug}><ProjectCard p={p} /></Item>)}</Stagger></div></section>}
      <section className="section"><div className="wrap"><Heading label="FAQ" title="Common" accent="Questions" center /><Faq items={faqs.slice(0, 4)} /></div></section>
      <section className="bg-ink py-20 text-center text-white"><div className="wrap"><Reveal><h2 className="t-section font-display">Need <span className="text-brand">{s.title}?</span></h2><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/contact" className="btn btn-brand">Request a Quote</Link><a className="btn btn-line" href={wa} {...extLink(wa)}><WhatsAppIcon size={16} />WhatsApp Us</a></div></Reveal></div></section>
    </>
  );
}