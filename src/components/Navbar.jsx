"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, ChevronDown, Mail, MapPin } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { Icon } from "./Ui";
import { useSettings } from "./SettingsProvider";
import { nav, extLink } from "@/lib/settings";
import { business } from "@/data/business";
import { categories } from "@/data/categories";

const ease = [0.22, 1, 0.36, 1];

function Burger({ open, onClick }) {
  const bar = "absolute left-0 h-0.5 w-5 rounded bg-white";
  return (
    <button onClick={onClick} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-brand sm:h-10 sm:w-10 lg:hidden">
      <span className="relative block h-4 w-5">
        <motion.span className={`${bar} top-0`} animate={open ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.35, ease }} />
        <motion.span className={`${bar} top-[7px]`} animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }} transition={{ duration: 0.25 }} />
        <motion.span className={`${bar} top-[14px]`} animate={open ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.35, ease }} />
      </span>
    </button>
  );
}

export default function Navbar() {
  const { elevators } = useSettings();
  const path = usePathname(), { scrollY } = useScroll();
  const [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false), [hidden, setHidden] = useState(false), [menu, setMenu] = useState(null), [acc, setAcc] = useState(null);

  useMotionValueEvent(scrollY, "change", (y) => { setScrolled(y > 30); setHidden(y > (scrollY.getPrevious() ?? 0) && y > 240); });
  useEffect(() => { setOpen(false); setMenu(null); setAcc(null); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  useEffect(() => {
    const esc = (e) => { if (e.key === "Escape") { setOpen(false); setMenu(null); } }, big = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", esc); window.addEventListener("resize", big);
    return () => { window.removeEventListener("keydown", esc); window.removeEventListener("resize", big); };
  }, []);

  const active = (h) => (h === "/" ? path === "/" : path.startsWith(h));
  const extra = extLink(business.whatsappUrl);
  const drop = { Services: categories.map((c) => [c.title, `/services#${c.slug}`, c.icon]), "Elevators & Solutions": elevators.map((e) => [e.title, `/elevators/${e.slug}`]) };

  return (
    <>
      <motion.header data-m initial={{ y: -100, opacity: 0 }} animate={{ y: hidden && !open && !menu ? -120 : 0, opacity: 1 }} transition={{ duration: 0.5, ease }} className="fixed inset-x-0 top-2 z-50 px-2.5 sm:top-4 sm:px-3" onMouseLeave={() => setMenu(null)}>
        <div className={`mx-auto flex w-full max-w-6xl items-center justify-between gap-2 rounded-full border border-white/10 py-1.5 pl-1.5 pr-1.5 text-white transition-all duration-300 sm:pl-2 sm:pr-2 ${scrolled || open ? "bg-ink/90 shadow-2xl backdrop-blur-xl" : "glass-dark"}`}>
          {/* Logo: small round logo on mobile, full logo from sm up */}
          <Link href="/" className="flex shrink-0 items-center" aria-label="Lahore Elevators home">
            <Image src={business.mobileLogo} alt="Lahore Elevators logo" width={72} height={72} className="h-9 w-9 rounded-full bg-white object-contain p-0.5 sm:hidden" />
            <span className="hidden rounded-full bg-white px-3 py-0.5 sm:block">
              <Image src={business.logo} alt="Lahore Elevators logo" width={240} height={80} priority className="h-10 w-auto object-contain" />
            </span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {nav.map(([t, h]) => (
              <div key={h} className="relative" onMouseEnter={() => setMenu(drop[t] ? t : null)}>
                <Link href={h} aria-current={active(h) ? "page" : undefined} className={`relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition xl:px-4 ${active(h) ? "" : "hover:text-silver"}`}>
                  {active(h) && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                  <span className="relative">{t}</span>{drop[t] && <ChevronDown size={14} className="relative" />}
                </Link>
                <AnimatePresence>
                  {menu === t && drop[t] && (
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.25 }} className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-4">
                      <div className="rounded-3xl border border-white/10 bg-ink/95 p-3 shadow-2xl backdrop-blur-xl"><ul className="grid gap-1">{drop[t].map(([n, href, ic]) => <li key={href}><Link href={href} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition hover:bg-brand">{ic && <Icon name={ic} size={16} className="text-brand" />}{n}</Link></li>)}</ul></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a href={business.whatsappUrl} {...extra} aria-label="Chat on WhatsApp" className="relative hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-lg xl:inline-flex"><span className="relative grid place-items-center text-[#25D366]"><span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/30" /><WhatsAppIcon size={18} className="relative" /></span>WhatsApp</a>
            <Link href="/contact" className="inline-flex items-center whitespace-nowrap rounded-full bg-brand px-3.5 py-2 text-xs font-semibold leading-none text-white transition hover:-translate-y-0.5 hover:shadow-lg sm:px-5 sm:py-2.5 sm:text-sm">Get a Quote</Link>
            <Burger open={open} onClick={() => setOpen(!open)} />
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div key="menu" id="mobile-menu" data-m role="dialog" aria-modal="true" aria-label="Menu" initial={{ clipPath: "inset(0% 0% 100% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} exit={{ clipPath: "inset(0% 0% 100% 0%)" }} transition={{ duration: 0.6, ease }} className="fixed inset-0 z-40 flex w-full flex-col overflow-y-auto overflow-x-hidden overscroll-contain bg-ink px-5 pb-8 pt-24 text-white lg:hidden">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true"><div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-brand/25 blur-3xl" /></div>
            <nav aria-label="Mobile" className="relative">
              {nav.map(([t, h], i) => (
                <motion.div key={h} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease }} className="border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <Link href={h} className={`flex min-w-0 flex-1 items-baseline gap-4 py-4 ${active(h) ? "text-brand" : ""}`}><span className="text-sm text-brand">0{i + 1}</span><span className="font-display text-2xl font-extrabold sm:text-3xl">{t}</span></Link>
                    {drop[t] && <button aria-label={`Show ${t} menu`} aria-expanded={acc === t} onClick={() => setAcc(acc === t ? null : t)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10"><ChevronDown size={18} className={`transition ${acc === t ? "rotate-180" : ""}`} /></button>}
                  </div>
                  <AnimatePresence>{acc === t && drop[t] && <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-3 pl-9">{drop[t].map(([n, href]) => <li key={href}><Link href={href} className="block py-2 text-sm text-white/75 hover:text-brand">{n}</Link></li>)}</motion.ul>}</AnimatePresence>
                </motion.div>
              ))}
            </nav>
            <motion.div className="relative mt-8 space-y-3" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.6, duration: 0.6, ease }}>
              <Link href="/contact" className="btn btn-brand w-full">Get a Quote <ArrowRight size={16} /></Link>
              <a href={business.whatsappUrl} {...extra} className="btn w-full bg-[#25D366] text-ink"><WhatsAppIcon size={20} />Chat on WhatsApp</a>
            </motion.div>
            <div className="relative mt-auto space-y-2.5 pt-8 text-sm text-white/60">
              <a href={business.directionsUrl} {...extLink(business.directionsUrl)} className="flex items-start gap-2 hover:text-brand"><MapPin size={15} className="mt-0.5 shrink-0 text-brand" />{business.address}</a>
              <a href={`mailto:${business.email}`} className="flex items-center gap-2 break-all hover:text-brand"><Mail size={15} className="shrink-0 text-brand" />{business.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}