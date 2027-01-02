import Link from "next/link";
import { CheckCircle2, Wrench, ClipboardCheck, ShieldCheck } from "lucide-react";
import { PageHero, Heading, JsonLd } from "@/components/Ui";
import { Reveal, Stagger, Item } from "@/components/Motion";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getPlans, getSettings } from "@/lib/data";
import { waLink, extLink, siteUrl } from "@/lib/settings";
export const revalidate = 60;
export const metadata = { title: "Elevator Maintenance Plans in Lahore - Lift Maintenance Company", description: "Elevator and lift maintenance plans in Lahore and across Pakistan. Regular checks, safety inspection and repair support. Request a quote.", alternates: { canonical: "/maintenance" } };
export default async function Maintenance() {
  const [plans, s] = await Promise.all([getPlans(), getSettings()]);
  const wa = waLink(s, "Hello Lahore Elevators, I want to know about elevator maintenance plans.");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Elevator maintenance", description: "Regular elevator and lift maintenance plans.", areaServed: { "@type": "Country", name: "Pakistan" }, provider: { "@type": "Organization", name: s.companyName, url: siteUrl } }} />
      <PageHero title="Elevator" accent="Maintenance Plans" text="Regular care keeps your lift safe, smooth and reliable." image="/images/categories/maintenance-repair.jpg" crumbs={[{ name: "Maintenance Plans", href: "/maintenance" }]} />
      <section className="section wrap"><Heading label="SERVICE PLANS" title="Choose a" accent="Maintenance Plan" center />
        <Stagger className="grid gap-6 lg:grid-cols-3">{plans.map((p, i) => (
          <Item key={p.name} from={i === 0 ? "left" : i === 2 ? "right" : "up"}><div className={`relative flex h-full flex-col rounded-[28px] border p-8 transition hover:-translate-y-2 hover:shadow-2xl ${p.popular ? "border-brand bg-ink text-white" : "border-line bg-white"}`}>
            {p.popular && <span className="t-label absolute -top-3 left-8 rounded-full bg-brand px-4 py-1 text-white">MOST CHOSEN</span>}
            <h3 className="t-card font-display">{p.name}</h3><p className={`t-body mt-2 ${p.popular ? "text-white/70" : "text-steel"}`}>{p.description}</p>
            <ul className="mt-6 flex-1 space-y-3">{(p.includes || []).map((x) => <li key={x} className="t-body flex gap-3"><CheckCircle2 size={18} className="mt-1 shrink-0 text-brand" />{x}</li>)}</ul>
            <dl className={`mt-6 space-y-2 border-t pt-5 text-sm ${p.popular ? "border-white/15 text-white/70" : "border-line text-steel"}`}>{p.frequency && <div><dt className="font-semibold">Inspection frequency</dt><dd>{p.frequency}</dd></div>}{p.support && <div><dt className="font-semibold">Support</dt><dd>{p.support}</dd></div>}</dl>
            <p className="font-display mt-5 text-xl font-extrabold text-brand">{p.price || "Request a Quote"}</p>
            <Link href="/contact" className="btn btn-brand mt-4">Request a Quote</Link></div></Item>))}</Stagger>
      </section>
      <section className="section bg-white"><div className="wrap"><Heading label="WHY MAINTENANCE" title="Why Regular" accent="Care Matters" />
        <Stagger className="grid gap-5 md:grid-cols-3">{[[ShieldCheck, "Safer lifts", "Regular checks help find problems early."], [Wrench, "Fewer breakdowns", "Well cared-for lifts usually run more smoothly."], [ClipboardCheck, "Clear reports", "We explain what we found in simple words."]].map(([I, t, d], i) => <Item key={t} from={i === 0 ? "left" : i === 2 ? "right" : "up"}><div className="h-full rounded-[28px] bg-soft p-7"><I className="text-brand" size={30} /><h3 className="t-card font-display mt-4">{t}</h3><p className="t-body mt-2 text-steel">{d}</p></div></Item>)}</Stagger></div></section>
      <section className="bg-ink py-20 text-center text-white"><div className="wrap"><Reveal><h2 className="t-section font-display">Talk to us about <span className="text-brand">maintenance</span></h2><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/contact" className="btn btn-brand">Contact Us</Link><a className="btn btn-line" href={wa} {...extLink(wa)}><WhatsAppIcon size={16} />WhatsApp Us</a></div></Reveal></div></section>
    </>
  );
}
