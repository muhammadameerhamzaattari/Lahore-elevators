import Link from "next/link";
import { Target, Telescope, ShieldCheck, Handshake, CheckCircle2, Compass, Layers } from "lucide-react";
import { PageHero, Heading, JsonLd, Img } from "@/components/Ui";
import { Reveal, Stagger, Item, DoorReveal } from "@/components/Motion";
import { BlobCollage, ArchTrio } from "@/components/AboutShapes";
import CitiesSection from "@/components/CitiesSection";
import { siteUrl } from "@/lib/settings";
export const metadata = { title: "About Us - Elevator Company in Lahore, Pakistan", description: "About Lahore Elevators, a Lahore-based elevator and lift solutions company serving homes, offices, hospitals and malls across Pakistan.", alternates: { canonical: "/about" } };
const blocks = [[Target, "Our Mission", "To provide safe, comfortable and dependable lift solutions that make buildings easier to use."], [Telescope, "Our Vision", "To be a trusted elevator partner for buildings across Pakistan."], [ShieldCheck, "Our Values", "Safety, honesty, quality work and respect for every customer."], [Handshake, "Our Approach", "We listen, explain in simple words, work carefully and check every job."]];
const reasons = ["Complete elevator solutions in one place", "Clear advice in simple words", "Careful installation and maintenance", "Safety-focused working steps", "Support for homes, offices and hospitals", "Service for customers across Pakistan"];
export default function About() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: "About Lahore Elevators", url: `${siteUrl}/about` }} />
      <PageHero title="About" accent="Lahore Elevators" text="Elevator and lift solutions from Lahore, for buildings across Pakistan." image="/lahore-elevator-about.webp" crumbs={[{ name: "About Us", href: "/about" }]} />
      <section className="section wrap grid items-center gap-14 lg:grid-cols-2">
        <Reveal from="left"><BlobCollage images={[{ src: "/images/categories/installation-design.jpg", alt: "Elevator installation in progress" }, { src: "/images/categories/maintenance-repair.jpg", alt: "Technician maintaining a lift" }, { src: "/images/categories/modernization-upgrades.jpg", alt: "Modernized lift cabin" }]} /></Reveal>
        <div><Heading label="WHO WE ARE" title="Lifts You Can" accent="Depend On" /><Reveal from="right"><p className="t-sub text-steel">Lahore Elevators provides elevator and lift solutions for residential, commercial and industrial buildings. Based in Lahore, we serve customers throughout Pakistan with a focus on dependable service, quality workmanship and practical solutions.</p><p className="t-body mt-4 text-steel">Whether you need a new home lift, regular maintenance, or an upgrade for an older lift, we explain your options in simple words and help you choose what suits your building.</p></Reveal></div>
      </section>
      <section className="section bg-ink text-white"><div className="wrap"><Heading label="WHAT DRIVES US" title="Mission, Vision" accent="and Values" light />
        <Stagger className="grid gap-5 sm:grid-cols-2">{blocks.map(([I, t, d], i) => <Item key={t} from={i % 2 ? "right" : "left"}><div className="h-full rounded-[28px] border border-white/10 p-8 transition hover:border-brand"><I className="text-brand" size={32} /><h3 className="t-card font-display mt-4">{t}</h3><p className="t-body mt-2 text-white/70">{d}</p></div></Item>)}</Stagger></div></section>
      <section className="section wrap grid items-center gap-14 lg:grid-cols-2">
        <div className="order-2 lg:order-1"><Heading label="OUR ENGINEERING APPROACH" title="Careful Planning," accent="Careful Work" />
          <Stagger className="space-y-4">{["We visit and understand your building", "We suggest a suitable lift type and layout", "We install or service with safety in mind", "We test the lift and hand it over with a clear explanation"].map((t, i) => <Item key={t} from="left"><div className="flex items-start gap-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand font-display font-extrabold text-white">{i + 1}</span><p className="t-body pt-1 text-steel">{t}</p></div></Item>)}</Stagger></div>
        <Reveal from="right" className="order-1 lg:order-2"><ArchTrio items={[{ src: "/images/elevators/passenger-elevators.jpg", alt: "Passenger elevators", label: "Passenger" }, { src: "/images/elevators/panoramic-glass-elevators.jpg", alt: "Glass elevators", label: "Glass" }, { src: "/images/elevators/home-elevators.jpg", alt: "Home elevators", label: "Home" }]} /></Reveal>
      </section>
      <section className="section bg-white"><div className="wrap"><Heading label="WHY CUSTOMERS CHOOSE US" title="Built on" accent="Trust" center />
        <Stagger className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">{reasons.map((r, i) => <Item key={r} from={i % 2 ? "right" : "left"}><div className="t-body flex items-center gap-3 rounded-2xl bg-soft p-5"><CheckCircle2 className="shrink-0 text-brand" />{r}</div></Item>)}</Stagger>
        <Reveal className="mt-12 text-center"><Link href="/contact" className="btn btn-brand">Contact Us</Link></Reveal></div></section>
      <CitiesSection label="SERVICE COVERAGE" title="Our Service Coverage" accent="Across Pakistan" id="coverage" />
    </>
  );
}
