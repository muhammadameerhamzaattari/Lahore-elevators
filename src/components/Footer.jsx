import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Clock, Facebook, Instagram, Linkedin, Youtube, Navigation, ExternalLink } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import Floating from "./Floating";
import { nav, extLink } from "@/lib/settings";
import { business } from "@/data/business";
import { categories } from "@/data/categories";

export default function Footer({ settings: s, elevators }) {
  const social = [[Facebook, s.facebook, "Facebook"], [Instagram, s.instagram, "Instagram"], [Linkedin, s.linkedin, "LinkedIn"], [Youtube, s.youtube, "YouTube"]].filter((x) => x[1]);
  const h = "t-card font-display mb-4 text-white";
  const link = "flex items-start gap-2 transition hover:text-brand";
  return (
    <footer className="overflow-x-clip bg-ink pb-8 pt-16 text-white/70 sm:pt-20">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Link href="/" aria-label="Lahore Elevators home" className="inline-block rounded-2xl bg-white px-4 py-2">
            <Image src={business.logo} alt="Lahore Elevators logo" width={240} height={80} className="h-12 w-auto object-contain sm:h-14" />
          </Link>
          <p className="t-body mt-4 text-sm">{s.description}</p>
          {social.length > 0 && <div className="mt-5 flex gap-2">{social.map(([I, href, n]) => <a key={n} href={href} aria-label={n} target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand hover:text-white"><I size={18} /></a>)}</div>}
        </div>

        <div><h2 className={h}>Quick Links</h2>{[...nav.slice(1), ["Maintenance Plans", "/maintenance"], ["Client Reviews", "/reviews"], ["FAQ", "/faq"]].map(([t, href]) => <Link key={href} href={href} className="block py-1.5 text-sm hover:text-brand">{t}</Link>)}</div>
        <div><h2 className={h}>Our Services</h2>{categories.map((c) => <Link key={c.slug} href={`/services#${c.slug}`} className="block py-1.5 text-sm hover:text-brand">{c.title}</Link>)}</div>
        <div><h2 className={h}>Elevator Solutions</h2>{elevators.slice(0, 9).map((e) => <Link key={e.slug} href={`/elevators/${e.slug}`} className="block py-1.5 text-sm hover:text-brand">{e.title}</Link>)}</div>

        <address className="space-y-3 text-sm not-italic">
          <h2 className={h}>Contact</h2>
          <a href={business.directionsUrl} {...extLink(business.directionsUrl)} className={link}><MapPin size={16} className="mt-0.5 shrink-0 text-brand" /><span>{business.address}</span></a>
          <a href={`mailto:${business.email}`} className="flex items-start gap-2 break-all transition hover:text-brand"><Mail size={16} className="mt-0.5 shrink-0 text-brand" />{business.email}</a>
          <a href={business.whatsappUrl} {...extLink(business.whatsappUrl)} className={link}><WhatsAppIcon size={16} className="mt-0.5 shrink-0 text-brand" /><span>WhatsApp: {business.whatsappDisplay}</span></a>
          {s.hours && <p className="flex items-start gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-brand" />{s.hours}</p>}
        </address>
      </div>

      {/* Office location + clickable map */}
      <div className="wrap mt-12 overflow-hidden rounded-[28px] border border-white/10 bg-white/[.03]">
        <div className="grid lg:grid-cols-5">
          <div className="flex flex-col justify-center gap-5 p-6 sm:p-8 lg:col-span-2">
            <div>
              <h2 className="t-card font-display text-white">Visit Our <span className="text-brand">Office</span> in Lahore</h2>
              <p className="mt-3 flex items-start gap-2 text-sm"><MapPin size={16} className="mt-0.5 shrink-0 text-brand" />{business.address}</p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a href={business.directionsUrl} {...extLink(business.directionsUrl)} className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"><Navigation size={16} />Get Directions</a>
              <a href={business.gmbUrl} {...extLink(business.gmbUrl)} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand"><ExternalLink size={16} />Google Business Profile</a>
            </div>
          </div>
          <div className="relative h-64 border-t border-white/10 sm:h-72 lg:col-span-3 lg:h-auto lg:min-h-[300px] lg:border-l lg:border-t-0">
            <iframe title="Lahore Elevators office location on Google Maps" src={business.embedUrl} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </div>

      <div className="wrap mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row">
        <p>&copy; {new Date().getFullYear()} {s.companyName}. {s.footerText || "All rights reserved."}</p>
        <p className="flex gap-4"><Link href="/privacy-policy" className="hover:text-brand">Privacy Policy</Link><Link href="/terms-and-conditions" className="hover:text-brand">Terms and Conditions</Link></p>
      </div>
      <Floating />
    </footer>
  );
}