import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero, Heading, ProjectCard, JsonLd, Img, ServiceCard } from "@/components/Ui";
import { Reveal, Stagger, Item } from "@/components/Motion";
import ScrollDoor from "@/components/ScrollDoor";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getElevator, getElevators, getServices, getProjects, getSettings } from "@/lib/data";
import { siteUrl, extLink } from "@/lib/settings";
import { business } from "@/data/business";
export const revalidate = 60;
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const e = await getElevator(slug);
  if (!e) return {};
  const title = e.seoTitle || `${e.title} in Pakistan`;
  const description = e.seoDescription || `${e.short} Request a quote from Lahore Elevators.`;
  return { title, description, ...(e.seoKeywords && { keywords: e.seoKeywords }), alternates: { canonical: `/elevators/${e.slug}` }, openGraph: { title, description, url: `/elevators/${e.slug}`, images: [{ url: e.image, width: 1200, height: 800, alt: e.title }] } };
}
const pad = (n) => String(n).padStart(2, "0");
export default async function ElevatorPage({ params }) {
  const { slug } = await params;
  const [e, others, services, projects, st] = await Promise.all([getElevator(slug), getElevators(), getServices(), getProjects(), getSettings()]);
  if (!e) notFound();
  const rel = (e.relatedServices || []).map((x) => services.find((s) => s.slug === x)).filter(Boolean);
  const first = e.title.split(" ")[0].toLowerCase();
  const relProjects = (projects.filter((p) => `${p.elevatorType} ${p.category}`.toLowerCase().includes(first)).concat(projects)).filter((p, i, a) => a.findIndex((x) => x.slug === p.slug) === i).slice(0, 3);
  const more = others.filter((x) => x.slug !== e.slug).slice(0, 3);
  const wa = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(`Hello Lahore Elevators, I want a quote for ${e.title}.`)}`;
  const chips = (a) => <ul className="mt-5 flex flex-wrap gap-2.5">{a.map((x) => <li key={x} className="rounded-full border border-line bg-soft px-4 py-2 text-sm font-medium">{x}</li>)}</ul>;
  const hasConf = e.configurations?.length > 0, hasApp = e.applications?.length > 0;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: e.title, serviceType: "Elevator supply and installation", description: e.description, image: e.image.startsWith("http") ? e.image : `${siteUrl}${e.image}`, areaServed: { "@type": "Country", name: "Pakistan" }, provider: { "@type": "Organization", name: st.companyName, url: siteUrl } }} />
      <PageHero title={e.title} text={e.short} image={e.image} crumbs={[{ name: "Elevators & Solutions", href: "/elevators" }, { name: e.title, href: `/elevators/${e.slug}` }]} />

      {/* Intro with scroll doors */}
      <section className="section wrap grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal from="left">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <ScrollDoor src={e.image} alt={`${e.title} - lift solutions in Lahore and Pakistan`} sizes="(min-width:1024px) 42vw, 90vw" className="aspect-[4/5] rounded-t-[999px] rounded-b-[40px] bg-ink shadow-2xl" />
            <div className="glass-dark absolute -bottom-5 right-5 z-20 rounded-2xl px-4 py-3 text-white sm:right-8">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/60">Lahore Elevators</p>
              <p className="font-display text-base font-bold">Supply &amp; Installation</p>
            </div>
          </div>
        </Reveal>
        <div>
          <Heading label="OVERVIEW" title="About This" accent="Elevator" />
          <Reveal from="right"><p className="t-sub text-steel">{e.description}</p>
            {hasApp && <><p className="t-label mt-8 text-brand">IDEAL FOR</p>{chips(e.applications)}</>}
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/contact" className="btn btn-brand">Request a Quote <ArrowRight size={16} /></Link><a className="btn btn-dark" href={wa} {...extLink(wa)}><WhatsAppIcon size={16} />WhatsApp Us</a></div></Reveal>
        </div>
      </section>

      {/* Key features */}
      {e.features?.length > 0 && (
        <section className="section bg-ink text-white"><div className="wrap">
          <Heading label="KEY FEATURES" title="Why Choose This" accent="Lift" light />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {e.features.map((f, i) => (
              <Item key={f} from={i % 2 ? "right" : "left"}>
                <div className="group h-full rounded-[28px] border border-white/10 bg-white/[.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-brand hover:bg-white/[.06]">
                  <span className="font-display text-5xl font-extrabold text-brand/30 transition group-hover:text-brand">{pad(i + 1)}</span>
                  <p className="t-card font-display mt-3">{f}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div></section>
      )}

      {/* Configurations + specs */}
      {(hasConf || e.specs?.length > 0) && (
        <section className="section bg-white"><div className="wrap">
          <div className={`grid gap-6 ${hasConf && e.specs?.length > 0 ? "lg:grid-cols-2" : ""}`}>
            {hasConf && <Reveal from="left"><div className="h-full rounded-[28px] bg-soft p-7 sm:p-9"><h2 className="t-card font-display">Available Configurations</h2><ul className="mt-5 space-y-3">{e.configurations.map((x) => <li key={x} className="t-body flex gap-3 text-steel"><CheckCircle2 size={18} className="mt-1 shrink-0 text-brand" />{x}</li>)}</ul></div></Reveal>}
            {e.specs?.length > 0 && <Reveal from="right"><div className="h-full rounded-[28px] bg-soft p-7 sm:p-9"><h2 className="t-card font-display">Technical Information</h2><dl className="mt-5 grid gap-3 sm:grid-cols-2">{e.specs.map((x) => { const [k, ...v] = x.split(":"); return <div key={x} className="rounded-2xl bg-white p-4"><dt className="text-xs font-semibold uppercase tracking-widest text-steel">{v.length ? k : "Detail"}</dt><dd className="font-semibold">{v.length ? v.join(":").trim() : k}</dd></div>; })}</dl></div></Reveal>}
          </div>
        </div></section>
      )}

      {rel.length > 0 && <section className="section wrap"><Heading label="RELATED SERVICES" title="Services for" accent="This Lift" /><Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{rel.map((x) => <Item key={x.slug}><ServiceCard s={x} /></Item>)}</Stagger></section>}

      {relProjects.length > 0 && <section className="section bg-white"><div className="wrap"><Heading label="OUR WORK" title="Related" accent="Projects" /><Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{relProjects.map((p) => <Item key={p.slug}><ProjectCard p={p} /></Item>)}</Stagger></div></section>}

      {/* Other lifts */}
      {more.length > 0 && (
        <section className="section wrap">
          <Heading label="EXPLORE MORE" title="Other Elevator" accent="Solutions" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((x, i) => (
              <Item key={x.slug} from={i === 1 ? "up" : i ? "right" : "left"}>
                <Link href={`/elevators/${x.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-ink">
                  <div className="absolute inset-0 transition duration-700 group-hover:scale-110"><Img src={x.image} alt={`${x.title} - lift solutions in Pakistan`} sizes="(min-width:1024px) 33vw, 100vw" /></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent transition group-hover:from-brand/90" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white"><h3 className="t-card font-display">{x.title}</h3><span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold">View Details <ArrowRight size={15} className="transition group-hover:translate-x-1" /></span></div>
                </Link>
              </Item>
            ))}
          </Stagger>
          <Reveal className="mt-10 text-center"><Link href="/elevators" className="btn btn-dark">View All Elevators</Link></Reveal>
        </section>
      )}

      <section className="bg-ink py-20 text-center text-white"><div className="wrap"><Reveal><h2 className="t-section font-display">Interested in <span className="text-brand">{e.title}?</span></h2><p className="t-body mx-auto mt-4 max-w-xl text-white/70">Tell us about your building and we will recommend the right setup.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/contact" className="btn btn-brand">Request a Quote</Link><a className="btn btn-line" href={wa} {...extLink(wa)}><WhatsAppIcon size={16} />WhatsApp Us</a></div></Reveal></div></section>
    </>
  );
}