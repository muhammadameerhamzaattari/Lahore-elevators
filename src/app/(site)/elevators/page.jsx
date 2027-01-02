import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero, Heading, JsonLd } from "@/components/Ui";
import { Reveal, Stagger, Item } from "@/components/Motion";
import ScrollDoor from "@/components/ScrollDoor";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getElevators } from "@/lib/data";
import { siteUrl, extLink } from "@/lib/settings";
import { business } from "@/data/business";
export const revalidate = 60;
export const metadata = { title: "Elevators & Solutions - Passenger, Home, Glass, Hospital Lifts in Pakistan", description: "Passenger, residential, commercial, goods, hospital, glass, hydraulic, MRL and home elevators in Lahore and across Pakistan.", alternates: { canonical: "/elevators" } };

const shapes = ["rounded-t-[999px] rounded-b-[36px]", "rounded-tl-[36px] rounded-br-[36px] rounded-tr-[130px] rounded-bl-[130px]", "rounded-[44px]"];
// Quick guide: use case -> elevator slug (cards only show if that lift exists)
const guide = [["Homes & villas", "home-elevators"], ["Offices & plazas", "commercial-elevators"], ["Hospitals & clinics", "hospital-bed-elevators"], ["Warehouses & factories", "freight-goods-elevators"], ["Malls & hotels", "panoramic-glass-elevators"], ["Apartment buildings", "passenger-elevators"]];
const pad = (n) => String(n).padStart(2, "0");

export default async function Elevators() {
  const list = await getElevators();
  const picks = guide.map(([use, slug]) => ({ use, e: list.find((x) => x.slug === slug) })).filter((x) => x.e);
  const wa = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent("Hello Lahore Elevators, I need help choosing the right lift.")}`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Elevator types", itemListElement: list.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.title, url: `${siteUrl}/elevators/${e.slug}` })) }} />
      <PageHero title="Elevators &" accent="Solutions" text="Find the right lift for your home, office, hospital or building." image="/images/elevators/panoramic-glass-elevators.jpg" crumbs={[{ name: "Elevators & Solutions", href: "/elevators" }]} />

      {/* Intro + quick jump */}
      <section className="section wrap pb-0">
        <div className="grid gap-2 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-10">
          <Heading label="ELEVATOR TYPES" title="Choose Your" accent="Lift Type" />
          <Reveal from="right"><p className="t-sub mb-10 text-steel">{list.length} lift types for homes, businesses and public buildings. Scroll to explore each one, or jump straight to the type you need.</p></Reveal>
        </div>
        <Reveal><nav aria-label="Jump to elevator type" className="flex flex-wrap gap-2">{list.map((e, i) => <a key={e.slug} href={`#${e.slug}`} className="group flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium transition hover:bg-brand hover:text-white"><span className="text-xs font-bold text-brand transition group-hover:text-white/80">{pad(i + 1)}</span>{e.title}</a>)}</nav></Reveal>
      </section>

      {/* Showcase rows */}
      <section className="wrap">
        {list.map((e, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={e.slug} id={e.slug} aria-labelledby={`h-${e.slug}`} className="scroll-mt-28 border-b border-line py-14 last:border-0 lg:py-20">
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <div className={flip ? "lg:order-2" : ""}>
                  <Reveal from={flip ? "right" : "left"}>
                    <div className="relative mx-auto max-w-md lg:max-w-none">
                      <ScrollDoor src={e.image} alt={`${e.title} - lift solutions in Lahore and Pakistan`} sizes="(min-width:1024px) 45vw, 90vw" className={`aspect-[4/5] bg-ink shadow-2xl ${shapes[i % 3]}`} />
                      {e.applications?.length > 0 && (
                        <div className="glass-dark absolute -bottom-5 left-5 z-20 max-w-[85%] rounded-2xl px-4 py-3 text-white sm:left-8">
                          <p className="text-[10px] font-semibold uppercase tracking-widest text-white/60">Ideal for</p>
                          <p className="font-display text-sm font-bold sm:text-base">{e.applications.slice(0, 3).join(" · ")}</p>
                        </div>
                      )}
                    </div>
                  </Reveal>
                </div>
                <div className="pt-4 lg:pt-0">
                  <Reveal from={flip ? "left" : "right"}>
                    <div className="flex items-end gap-4"><span aria-hidden="true" className="font-display text-6xl font-extrabold leading-none text-brand/20 sm:text-7xl">{pad(i + 1)}</span><p className="t-label mb-2 flex items-center gap-3 text-brand"><span className="h-px w-10 bg-brand" />ELEVATOR TYPE</p></div>
                    <h2 id={`h-${e.slug}`} className="t-section font-display mt-3">{e.title}</h2>
                    <p className="t-sub mt-4 text-steel">{e.short}</p>
                    {e.description && <p className="t-body mt-3 text-steel">{e.description}</p>}
                  </Reveal>
                  {e.features?.length > 0 && (
                    <Stagger gap={0.07} className="mt-6 grid gap-3 sm:grid-cols-2">
                      {e.features.slice(0, 4).map((f) => <Item key={f} from={flip ? "left" : "right"}><div className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-sm font-medium"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand" />{f}</div></Item>)}
                    </Stagger>
                  )}
                  <Reveal delay={0.1} className="mt-7 flex flex-wrap gap-3">
                    <Link href={`/elevators/${e.slug}`} className="btn btn-dark">View Details <ArrowRight size={16} /></Link>
                    <Link href="/contact" className="btn btn-brand">Get a Quote</Link>
                  </Reveal>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Quick guide */}
      {picks.length > 0 && (
        <section className="section bg-white"><div className="wrap">
          <Heading label="QUICK GUIDE" title="Which Lift Is" accent="Right for You?" center />
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {picks.map(({ use, e }, i) => (
              <Item key={e.slug} from={i % 2 ? "right" : "left"}>
                <Link href={`/elevators/${e.slug}`} className="group flex h-full items-center gap-4 rounded-[28px] border border-line bg-soft p-6 transition duration-300 hover:-translate-y-1 hover:border-brand hover:bg-white hover:shadow-xl">
                  <span className="min-w-0 flex-1"><span className="t-label block text-steel">FOR</span><span className="font-display mt-1 block text-xl font-extrabold">{use}</span><span className="t-body mt-1 block text-brand">{e.title}</span></span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white transition group-hover:bg-brand"><ArrowRight size={18} className="transition group-hover:translate-x-0.5" /></span>
                </Link>
              </Item>
            ))}
          </Stagger>
        </div></section>
      )}

      {/* CTA */}
      <section className="bg-ink py-20 text-center text-white sm:py-24"><div className="wrap">
        <Reveal><h2 className="t-section font-display mx-auto max-w-3xl">Not sure which lift is <span className="text-brand">right for you?</span></h2>
          <p className="t-body mx-auto mt-4 max-w-xl text-white/70">Tell us about your building and our team will suggest the right type.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/contact" className="btn btn-brand">Ask Our Team</Link><a className="btn btn-line" href={wa} {...extLink(wa)}><WhatsAppIcon size={16} />WhatsApp Us</a></div></Reveal>
      </div></section>
    </>
  );
}