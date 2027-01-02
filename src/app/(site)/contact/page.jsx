import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/Ui";
import { Reveal, Stagger, Item } from "@/components/Motion";
import ContactForm from "@/components/ContactForm";
import { pickCities } from "@/components/CitiesSection";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getSettings, getServices } from "@/lib/data";
import { waLink, extLink } from "@/lib/settings";
export const revalidate = 60;
export const metadata = { title: "Contact Lahore Elevators - Elevator Quotation in Pakistan", description: "Contact Lahore Elevators for elevator installation, maintenance and repair quotations in Lahore and across Pakistan. Call, WhatsApp or send a message.", alternates: { canonical: "/contact" } };
export default async function Contact() {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  const wa = waLink(s), cities = pickCities(s).map((c) => c.name);
  const cards = [[Phone, "Phone", s.phone, s.phone && `tel:${s.phone}`], [Mail, "Email", s.email, s.email && `mailto:${s.email}`], [MapPin, "Office Location", s.address || "Lahore, Pakistan"], [Clock, "Business Hours", s.hours]].filter((c) => c[2]);
  return (
    <>
      <PageHero title="Let's Talk About Your" accent="Elevator Project." text="Send us your details or chat with us directly on WhatsApp." image="/images/elevator-company-lahore-cta.webp" crumbs={[{ name: "Contact Us", href: "/contact" }]} />
      <section className="section wrap grid gap-10 lg:grid-cols-2">
        <Stagger className="space-y-4">
          <Item from="left"><a href={wa} {...extLink(wa)} className="flex items-center gap-5 rounded-[28px] bg-[#25D366] p-7 text-ink shadow-xl transition hover:scale-[1.02]"><WhatsAppIcon size={42} /><span><span className="t-card font-display block">Contact via WhatsApp</span><span className="text-sm">Tap to open the chat directly</span></span></a></Item>
          {cards.map(([I, t, v, h]) => <Item key={t} from="left"><div className="flex items-center gap-4 rounded-[28px] bg-white p-6"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand"><I size={24} /></span><div className="min-w-0"><p className="t-label text-steel">{t.toUpperCase()}</p>{h ? <a href={h} className="break-all font-semibold hover:text-brand">{v}</a> : <p className="font-semibold">{v}</p>}</div></div></Item>)}
          {s.address && <Item from="left"><iframe title="Office location map" loading="lazy" className="h-64 w-full rounded-[28px] border-0" src={`https://www.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`} /></Item>}
        </Stagger>
        <Reveal from="right"><ContactForm cities={cities} services={services.map((x) => ({ slug: x.slug, title: x.title, category: x.category }))} /></Reveal>
      </section>
    </>
  );
}
