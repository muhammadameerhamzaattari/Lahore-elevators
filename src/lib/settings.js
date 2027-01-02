// Website settings. Real values come from the admin panel (database). Until then the .env.local values are used.
export const defaults = {
  companyName: "Lahore Elevators",
  description: "Elevator and lift installation, maintenance, repair and modernization in Lahore and across Pakistan.",
  phone: process.env.NEXT_PUBLIC_PHONE || "", email: process.env.NEXT_PUBLIC_EMAIL || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "", address: process.env.NEXT_PUBLIC_ADDRESS || "", hours: process.env.NEXT_PUBLIC_HOURS || "",
  cities: [], facebook: "", instagram: "", linkedin: "", youtube: "", footerText: "", seoTitle: "", seoDescription: "", logo: "",
};
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
// Opens the WhatsApp chat directly. If no number is set it goes to the contact page.
export const waLink = (s, text = "Hello Lahore Elevators, I would like a quote.") => (s?.whatsapp ? `https://wa.me/${s.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}` : "/contact");
export const extLink = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
export const nav = [["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Elevators & Solutions", "/elevators"], ["Projects", "/projects"], ["Contact Us", "/contact"]];
