"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Send, CheckCircle2 } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { useSettings } from "./SettingsProvider";
import { waLink, extLink } from "@/lib/settings";
import { categories } from "@/data/categories";
import { api } from "@/lib/client";
const phone = /^(?:\+92|0092|92|0)\d{10}$/; // Pakistan: 03xx-xxxxxxx or 042-xxxxxxxx
const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z.string().trim().refine((v) => phone.test(v.replace(/[\s-]/g, "")), "Please enter a correct Pakistan phone number"),
  email: z.string().trim().email("Please enter a correct email").or(z.literal("")),
  city: z.string().min(1, "Please choose your city"), buildingType: z.string().min(1, "Please choose building type"),
  service: z.string().min(1, "Please choose a service"), elevatorType: z.string(),
  message: z.string().trim().min(10, "Please write a short message"), website: z.string().max(0),
});
const buildings = ["House / Villa", "Apartment building", "Office / Plaza", "Shopping mall", "Hospital / Clinic", "Hotel", "Factory / Warehouse", "School / University", "Other"];
const Err = ({ e }) => <span className="mt-1 block text-xs text-red-600">{e?.message}</span>;
export default function ContactForm({ cities, services }) {
  const { settings, elevators } = useSettings();
  const [sent, setSent] = useState(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { website: "", email: "", elevatorType: "" } });
  const send = async (d) => { try { await api("/api/messages", { method: "POST", body: d }); toast.success("Message sent successfully"); setSent(d); reset(); } catch (e) { toast.error(e.message); } };
  const f = "mt-1.5 w-full rounded-2xl border border-line bg-soft px-4 py-3.5 text-sm outline-none transition focus:border-brand focus:bg-white";
  if (sent) { const href = waLink(settings, `Hello Lahore Elevators, I just sent a message about ${sent.service} in ${sent.city}.`); return (
    <div className="rounded-[28px] bg-white p-10 text-center shadow-xl"><CheckCircle2 className="mx-auto text-brand" size={48} /><h3 className="t-card font-display mt-4">Thank you, {sent.name.split(" ")[0]}!</h3><p className="t-body mt-2 text-steel">We received your message. Our team will contact you soon.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3"><a className="btn btn-brand" {...extLink(href)} href={href}><WhatsAppIcon size={16} />Also chat on WhatsApp</a><button className="btn btn-dark" onClick={() => setSent(null)}>Send Another</button></div></div>); }
  return (
    <form onSubmit={handleSubmit(send)} className="space-y-4 rounded-[28px] bg-white p-6 shadow-xl sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">Full Name<input className={f} autoComplete="name" {...register("name")} /><Err e={errors.name} /></label>
        <label className="block text-sm font-medium">Phone Number<input className={f} inputMode="tel" placeholder="0300 1234567" autoComplete="tel" {...register("phone")} /><Err e={errors.phone} /></label>
      </div>
      <label className="block text-sm font-medium">Email (optional)<input className={f} type="email" autoComplete="email" {...register("email")} /><Err e={errors.email} /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">City<select className={f} {...register("city")}><option value="">Choose city</option>{cities.map((c) => <option key={c}>{c}</option>)}<option>Other city</option></select><Err e={errors.city} /></label>
        <label className="block text-sm font-medium">Building Type<select className={f} {...register("buildingType")}><option value="">Choose building</option>{buildings.map((b) => <option key={b}>{b}</option>)}</select><Err e={errors.buildingType} /></label>
      </div>
      <label className="block text-sm font-medium">Service Required<select className={f} {...register("service")}><option value="">Choose a service</option>{categories.map((c) => <optgroup key={c.slug} label={c.title}>{services.filter((s) => s.category === c.slug).map((s) => <option key={s.slug}>{s.title}</option>)}</optgroup>)}<option>Not sure - please advise</option></select><Err e={errors.service} /></label>
      <label className="block text-sm font-medium">Elevator Type (optional)<select className={f} {...register("elevatorType")}><option value="">Not sure</option>{elevators.map((e) => <option key={e.slug}>{e.title}</option>)}</select></label>
      <label className="block text-sm font-medium">Message<textarea rows={4} className={f} {...register("message")} /><Err e={errors.message} /></label>
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("website")} />
      <button disabled={isSubmitting} className="btn btn-brand w-full"><Send size={16} />{isSubmitting ? "Sending..." : "Send Message"}</button>
    </form>
  );
}
