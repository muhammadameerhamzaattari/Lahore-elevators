import Link from "next/link";
import { ArrowRight, Star, ShieldCheck, Layers, Cpu, Globe, Wrench, Settings2, Quote, MessagesSquare, Lightbulb, HardHat, ClipboardCheck, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { Img, Heading, ProjectCard, ReviewCard, ElevatorCard } from "@/components/Ui";
import { Reveal, SplitText, Stagger, Item, Float, Line, Parallax, DoorReveal, FloorIndicator } from "@/components/Motion";
import HexCluster from "@/components/HexCluster";
import CitiesSection from "@/components/CitiesSection";
import HomeServices from "@/components/HomeServices";
import Faq from "@/components/Faq";
import { categories } from "@/data/categories";
import { faqs } from "@/data/faq";
import { getProjects, getReviews, getElevators, getSettings, getServices } from "@/lib/data";
import { waLink, extLink } from "@/lib/settings";
import { dirFor } from "@/lib/dir";
export const metadata = { title: { absolute: "Elevator Company in Lahore & Pakistan | Lift Installation & Maintenance | Lahore Elevators" }, description: "Lahore Elevators: lift and elevator installation, maintenance, repair and modernization in Lahore and across Pakistan. Home, passenger, glass, hospital and goods lifts.", alternates: { canonical: "/" } };
export const revalidate = 60;
const ticker = ["Elevator Installation", "Elevator Maintenance", "Elevator Modernization", "Passenger Elevators", "Glass Elevators", "Stair Lifts", "Escalators", "Accessibility Solutions"];
const why = [[Layers, "Complete Elevator Solutions", "From planning to maintenance, one team looks after your lift."], [HardHat, "Professional Installation", "Careful installation steps planned around your building."], [Wrench, "Reliable Maintenance Support", "Regular care to keep your lift running smoothly."], [Cpu, "Modern Elevator Technology", "Modern lift types such as glass, MRL and home lifts."], [ShieldCheck, "Safety-Focused Work", "Safety checks and clear reports on every job."], [Globe, "Nationwide Service Coverage", "Based in Lahore and serving customers across Pakistan."]];
const steps = [[MessagesSquare, "Understand Your Requirements"], [Lightbulb, "Recommend the Right Solution"], [HardHat, "Professional Installation or Service"], [ClipboardCheck, "Inspection and Handover"]];
export default async function Home() {
  const [projects, reviews, elevators, s, services] = await Promise.all([getProjects(), getReviews(3), getElevators(), getSettings(), getServices()]);
  const featured = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)].slice(0, 4);
  const wa = waLink(s);
  const serviceList = services.map(({ slug, title, category }) => ({ slug, title, category }));
  return (
    <>
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pb-16 pt-32 text-white">
        <Parallax className="absolute inset-0 -z-10"><Img src="/images/elevator-company-lahore-hero.webp" alt="Modern panoramic glass elevator installed by Lahore Elevators" priority sizes="100vw" /></Parallax>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/20" /><div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal from="left"><p className="t-label mb-5 flex items-center gap-3 text-silver"><span className="h-px w-10 bg-brand" />LAHORE ELEVATORS | ELEVATOR SOLUTIONS ACROSS PAKISTAN</p></Reveal>
            <SplitText as="h1" text="Smarter Elevation." accent="Built for Every Space." delay={0.2} className="t-hero font-display" />
            <Reveal delay={0.5}><p className="t-sub mt-6 max-w-xl text-white/80">Complete elevator and lift solutions designed for comfort, safety, and reliable performance. From installation to maintenance, we help buildings move better.</p></Reveal>
            <Reveal delay={0.7} className="mt-9 flex flex-wrap gap-3"><Link href="/elevators" className="btn btn-light">Explore Our Solutions <ArrowRight size={16} /></Link><Link href="/contact" className="btn btn-brand">Request a Free Quote</Link></Reveal>
          </div>
          <div className="hidden space-y-4 lg:block">
            {["Elevator Installation", "Professional Maintenance", "Modernization & Upgrades"].map((t, i) => (
              <Reveal key={t} from="right" delay={0.4 + i * 0.15}><Float delay={i * 0.6} className={`glass-dark flex items-center gap-4 rounded-3xl p-5 ${i === 1 ? "ml-10" : ""}`}>{i === 0 ? <FloorIndicator /> : <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand"><Star size={18} /></span>}<span className="font-display text-lg font-bold">{t}</span></Float></Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-white py-6" aria-label="Our solutions"><div className="marquee font-display text-xl font-bold text-deep sm:text-2xl">{[...ticker, ...ticker].map((t, i) => <span key={i} className="mx-7 flex items-center gap-7">{t}<Star size={14} className="fill-brand text-brand" /></span>)}</div></div>

      <section className="section wrap grid items-center gap-14 lg:grid-cols-2">
        <Reveal from="left"><HexCluster images={[{ src: "/lahore-elevator-about.webp", alt: "Lahore Elevators team installing a lift" }, { src: "/images/categories/installation-design.jpg", alt: "Elevator installation work" }, { src: "/images/categories/maintenance-repair.jpg", alt: "Elevator maintenance technician" }]} /></Reveal>
        <div>
          <Heading label="ABOUT LAHORE ELEVATORS" title="Moving People." accent="Connecting Spaces." />
          <Reveal from="right"><p className="t-sub text-steel">Lahore Elevators provides elevator and lift solutions for residential, commercial, and industrial buildings. Based in Lahore, we serve customers throughout Pakistan with a focus on dependable service, quality workmanship, and practical solutions.</p>
            <Link href="/about" className="btn btn-dark mt-8">Discover Our Company <ArrowRight size={16} /></Link></Reveal>
        </div>
      </section>

      <section className="section bg-white"><div className="wrap">
        <Heading label="OUR SERVICES" title="Elevator & Lift" accent="Services" />
        <HomeServices categories={categories} services={serviceList} />
        <Reveal className="mt-12 text-center"><Link href="/services" className="btn btn-brand">Explore All Services <ArrowRight size={16} /></Link></Reveal>
      </div></section>

      <section className="section bg-ink text-white"><div className="wrap">
        <Heading label="WHY CHOOSE US" title="Why Lahore" accent="Elevators?" light />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{why.map(([I, t, d], i) => <Item key={t} from={dirFor(i)}><div className="group h-full rounded-[28px] border border-white/10 bg-white/[.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-brand hover:bg-white/[.06]"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand/15 text-brand transition group-hover:bg-brand group-hover:text-white"><I size={26} /></span><h3 className="t-card font-display mt-5">{t}</h3><p className="t-body mt-2 text-white/65">{d}</p></div></Item>)}</Stagger>
      </div></section>

      <section className="section wrap">
        <Heading label="ELEVATOR TYPES" title="Elevators and" accent="Solutions" />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{elevators.map((e, i) => <Item key={e.slug} from={dirFor(i)}><ElevatorCard e={e} /></Item>)}</Stagger>
        <Reveal className="mt-12 text-center"><Link href="/elevators" className="btn btn-dark">See All Elevator Types <ArrowRight size={16} /></Link></Reveal>
      </section>

      <section className="section bg-white"><div className="wrap">
        <Heading label="FEATURED PROJECTS" title="Our Elevator" accent="Projects" />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">{featured.map((p, i) => <Item key={p.slug} from={i % 2 ? "right" : "left"} className={i === 0 ? "lg:row-span-2" : i === 3 ? "lg:col-span-2" : ""}><ProjectCard p={p} tall={i === 0} /></Item>)}</Stagger>
        <Reveal className="mt-12 text-center"><Link href="/projects" className="btn btn-brand">View All Projects <ArrowRight size={16} /></Link></Reveal>
      </div></section>

      <CitiesSection />

      <section className="section wrap">
        <Heading label="HOW WE WORK" title="Our Working" accent="Process" center />
        <div className="relative"><Line className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-brand/50 lg:block" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([I, t], i) => <Item key={t}><div className="h-full rounded-[28px] bg-white p-7 text-center"><span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-white shadow-lg"><I size={26} /></span><p className="font-display mt-4 text-4xl font-extrabold text-brand/25">0{i + 1}</p><h3 className="t-card font-display">{t}</h3></div></Item>)}</Stagger></div>
      </section>

      <section className="section bg-white"><div className="wrap">
        <Heading label="CLIENT REVIEWS" title="What Clients" accent="Say" center />
        {reviews.length ? (<><Stagger className="grid gap-6 md:grid-cols-3">{reviews.map((r, i) => <Item key={r.id} from={dirFor(i)}><ReviewCard r={r} /></Item>)}</Stagger><Reveal className="mt-10 text-center"><Link href="/reviews" className="btn btn-dark">Read All Reviews</Link></Reveal></>) : (<Reveal from="zoom"><div className="mx-auto max-w-2xl rounded-[28px] border border-dashed border-silver bg-soft p-10 text-center"><Quote className="mx-auto text-brand" size={36} /><p className="t-card font-display mt-4">Client reviews will appear here</p><p className="t-body mt-2 text-steel">We only show genuine reviews approved by our team.</p><Link href="/reviews" className="btn btn-dark mt-6">Visit Reviews Page</Link></div></Reveal>)}
      </div></section>

      <section className="section"><div className="wrap">
        <Heading label="FAQ" title="Common" accent="Questions" center />
        <Faq items={faqs.slice(0, 6)} />
        <Reveal className="mt-10 text-center"><Link href="/faq" className="btn btn-dark">All Questions <ArrowRight size={16} /></Link></Reveal>
      </div></section>


      <section className="relative isolate overflow-hidden bg-ink py-24 text-center text-white sm:py-32">
        <Parallax className="absolute inset-0 -z-10"><Img src="/images/elevator-company-lahore-cta.webp" alt="" sizes="100vw" /></Parallax><div className="absolute inset-0 -z-10 bg-ink/80" />
        <div className="wrap"><SplitText text="Ready to Move Your" accent="Project Forward?" className="t-page font-display mx-auto max-w-4xl" />
          <Reveal delay={0.3}><p className="t-sub mx-auto mt-5 max-w-xl text-white/80">Tell us about your building and elevator requirements. Our team is ready to help you explore the right solution.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3"><Link href="/contact" className="btn btn-brand">Request a Quote</Link><Link href="/contact" className="btn btn-line">Contact Our Team</Link></div></Reveal></div>
      </section>
    </>
  );
}