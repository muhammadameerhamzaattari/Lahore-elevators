import Link from "next/link";
import { MapPin, ArrowUpRight, ArrowRight } from "lucide-react";
import { cities as all } from "@/data/cities";
import { getSettings } from "@/lib/data";
import { waLink, extLink } from "@/lib/settings";
import { Heading, Img } from "./Ui";
import WhatsAppIcon from "./WhatsAppIcon";
import { Reveal, Stagger, Item } from "./Motion";
export const pickCities = (s) => (s.cities?.length ? all.filter((c) => s.cities.some((n) => n.toLowerCase() === c.name.toLowerCase())) : all);
// Service areas with city photos. Cities can be chosen in Admin > Settings. These are service areas, not branch offices.
export default async function CitiesSection({ label = "SERVICE LOCATIONS", title = "Elevator Solutions", accent = "Across Pakistan.", id = "areas", intro = "Lahore is our home. We also serve customers in other cities of Pakistan. Tap your city to ask for a quote on WhatsApp." }) {
  const s = await getSettings(), cities = pickCities(s), wa = waLink(s);
  // Lahore is the big card (4 cells). If the other cards do not fill the 4-column grid evenly, the last cards become wide.
  const extra = (4 - ((cities.length + 3) % 4)) % 4;
  const span = (i) => (i === 0 ? "col-span-2 lg:row-span-2" : i >= cities.length - extra ? "lg:col-span-2" : "");
  return (
    <section id={id} className="section bg-ink text-white"><div className="wrap">
      <div className="mb-10 grid gap-2 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-10">
        <Heading label={label} title={title} accent={accent} light />
        <Reveal from="right"><p className="t-sub mb-10 text-white/70">{intro}</p></Reveal>
      </div>
      <Stagger className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-5 lg:grid-cols-4">
        {cities.map((c, i) => {
          const href = waLink(s, `Hello Lahore Elevators, I need elevator services in ${c.name}.`);
          return (
            <Item key={c.slug} from={i % 2 ? "right" : "left"} className={span(i)}>
              <a href={href} {...extLink(href)} aria-label={`Elevator and lift services in ${c.name} - ask for a quote`} className="group relative block h-full overflow-hidden rounded-[22px] bg-deep sm:rounded-[28px]">
                <div className="absolute inset-0 transition duration-700 group-hover:scale-110"><Img src={c.image} alt={`${c.name}, ${c.region} - elevator and lift services in ${c.name}, Pakistan`} sizes={i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"} /></div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/35 to-ink/10 transition duration-500 group-hover:from-brand/90 group-hover:via-brand/30" />
                <span className="glass-dark absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium sm:left-4 sm:top-4 sm:text-xs"><MapPin size={12} className="text-silver" />{c.region}</span>
                <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white text-ink transition duration-300 group-hover:rotate-45 sm:right-4 sm:top-4 sm:h-10 sm:w-10"><ArrowUpRight size={15} /></span>
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                  <span lang="ur" dir="rtl" className="font-urdu block text-left text-sm text-silver transition group-hover:text-white sm:text-base">{c.ur}</span>
                  <h3 className={`font-display font-extrabold leading-none ${i === 0 ? "text-3xl lg:text-5xl" : "text-lg sm:text-2xl"}`}>{c.name}</h3>
                </div>
              </a>
            </Item>
          );
        })}
      </Stagger>
      <Reveal className="mt-12 text-center">
        <p className="t-body mx-auto max-w-xl text-white/70">Your city is not in the list? Contact us and we will tell you if we can help with your project.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/contact" className="btn btn-brand">Get a Quote <ArrowRight size={16} /></Link><a href={wa} {...extLink(wa)} className="btn btn-line"><WhatsAppIcon size={16} />Chat on WhatsApp</a></div>
      </Reveal>
    </div></section>
  );
}