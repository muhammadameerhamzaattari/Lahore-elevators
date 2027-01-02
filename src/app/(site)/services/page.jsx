import Link from "next/link";
import { PageHero, Heading, JsonLd } from "@/components/Ui";
import { Reveal } from "@/components/Motion";
import ServicesExplorer from "@/components/ServicesExplorer";
import CitiesSection from "@/components/CitiesSection";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { categories } from "@/data/categories";
import { getServices, getSettings } from "@/lib/data";
import { siteUrl, waLink, extLink } from "@/lib/settings";
export const revalidate = 60;
export const metadata = { title: "Elevator Services in Lahore & Pakistan - Installation, Maintenance, Repair", description: "Elevator installation, maintenance, repair, modernization, stair lifts and escalators in Lahore, Islamabad, Karachi and across Pakistan. 30 lift services.", alternates: { canonical: "/services" } };
export default async function Services() {
  const [services, s] = await Promise.all([getServices(), getSettings()]);
  const wa = waLink(s);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Elevator and lift services", itemListElement: services.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.title, url: `${siteUrl}/services/${x.slug}` })) }} />
      <PageHero title="Elevator & Lift" accent="Services" text="Installation, maintenance, repair, modernization, stair lifts and escalators for buildings across Pakistan." image="/images/categories/installation-design.jpg" crumbs={[{ name: "Services", href: "/services" }]} />
      <section className="section wrap pb-0">
        <div className="mb-12 grid gap-2 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-10"><Heading label="WHAT WE OFFER" title="Complete Lift" accent="Solutions" /><Reveal from="right"><p className="t-sub mb-10 text-steel">{services.length} services in {categories.length} main categories. Open a category to see every service inside it, then tap a service to read more. From a new lift in Lahore to maintenance in another city, tell us what you need and we will guide you.</p></Reveal></div>
        <ServicesExplorer services={services} categories={categories} />
      </section>
      <CitiesSection label="SERVICE AREAS" title="Where We Provide" accent="These Services" />
      <section className="section bg-white text-center"><div className="wrap"><Reveal from="zoom"><h2 className="t-section font-display mx-auto max-w-3xl">Not sure which service <span className="text-brand">you need?</span></h2><p className="t-body mx-auto mt-4 max-w-xl text-steel">Tell us about your building and we will suggest the right solution.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/contact" className="btn btn-brand">Request a Quote</Link><a href={wa} {...extLink(wa)} className="btn btn-dark"><WhatsAppIcon size={16} />Chat on WhatsApp</a></div></Reveal></div></section>
    </>
  );
}