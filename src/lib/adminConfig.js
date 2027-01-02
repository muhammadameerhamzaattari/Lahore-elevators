// Describes the admin forms. Add or remove a field here and the admin screen updates by itself. (Safe to import in the browser.)
import { categories } from "@/data/categories";
const cats = categories.map((c) => [c.slug, c.title]);
const seo = { title: "SEO Settings", fields: [
  { k: "seoTitle", label: "SEO Title (shown on Google)", type: "text", hint: "Up to 70 letters. Leave empty to use the automatic title." },
  { k: "seoDescription", label: "SEO Description", type: "textarea", rows: 2, hint: "Up to 170 letters." },
  { k: "seoKeywords", label: "SEO Keywords", type: "text", hint: "Separate with commas, for example: lift installation in Lahore" },
] };
export const adminConfig = {
  projects: { title: "Projects", singular: "Project", thumb: "image", titleKey: "title", sub: ["category", "location"], flags: ["published", "featured"], publicPath: "/projects", filterKey: "category", sections: [
    { title: "1. Basic Information", fields: [
      { k: "title", label: "Project Title", type: "text", required: true },
      { k: "category", label: "Category", type: "text", required: true, list: ["Residential Elevators", "Commercial Elevators", "Glass Elevators", "Hospital Elevators", "Escalators", "Modernization"], hint: "Example: Glass Elevators" },
      { k: "location", label: "Project Location", type: "text", required: true, hint: "Example: Gulberg, Lahore" },
      { k: "date", label: "Completion Date", type: "text", hint: "Year or date, example: 2025" },
      { k: "clientName", label: "Client Name (optional)", type: "text" } ] },
    { title: "2. Project Details", fields: [
      { k: "short", label: "Short Description", type: "textarea", rows: 2, required: true, hint: "10 to 200 letters" },
      { k: "description", label: "Full Description", type: "textarea", rows: 6, required: true },
      { k: "buildingType", label: "Building Type", type: "text", hint: "Example: Shopping plaza" },
      { k: "elevatorType", label: "Elevator Type", type: "text", hint: "Example: Panoramic / Glass Elevator" },
      { k: "work", label: "Work Completed", type: "lines", hint: "one on each line" } ] },
    { title: "3. Project Images", fields: [{ k: "image", label: "Featured Image", type: "image" }, { k: "gallery", label: "Gallery Photos (up to 6, shown in hexagon boxes)", type: "gallery" }] },
    { title: "4. Technical Information", fields: [{ k: "technical", label: "Technical Information (only verified details)", type: "textarea", rows: 3 }] },
    seo,
    { title: "6. Publishing Settings", fields: [{ k: "published", label: "Published (visible on the website)", type: "checkbox", default: true }, { k: "featured", label: "Featured (shown on the home page)", type: "checkbox" }] },
  ] },
  services: { title: "Services", singular: "Service", thumb: "image", titleKey: "title", sub: ["category"], flags: ["published"], publicPath: "/services", filterKey: "category", filterOptions: cats, sections: [
    { title: "1. Basic Information", fields: [
      { k: "title", label: "Service Title", type: "text", required: true },
      { k: "category", label: "Category", type: "select", options: cats, required: true },
      { k: "order", label: "Order (small number shows first)", type: "number" },
      { k: "image", label: "Service Image (empty = category photo)", type: "image" } ] },
    { title: "2. Content", fields: [
      { k: "short", label: "Short Description", type: "textarea", rows: 2, required: true },
      { k: "description", label: "Detailed Content", type: "textarea", rows: 7, required: true },
      { k: "benefits", label: "Benefits", type: "lines", hint: "one on each line" },
      { k: "applications", label: "Applications", type: "lines", hint: "one on each line" },
      { k: "buildingTypes", label: "Suitable Building Types", type: "lines", hint: "one on each line" } ] },
    seo,
    { title: "4. Publishing", fields: [{ k: "published", label: "Published (visible on the website)", type: "checkbox", default: true }] },
  ] },
  elevators: { title: "Elevator Solutions", singular: "Elevator Solution", thumb: "image", titleKey: "title", sub: [], flags: ["published"], publicPath: "/elevators", sections: [
    { title: "1. Basic Information", fields: [
      { k: "title", label: "Elevator Name", type: "text", required: true },
      { k: "order", label: "Order (small number shows first)", type: "number" },
      { k: "image", label: "Image", type: "image" } ] },
    { title: "2. Content", fields: [
      { k: "short", label: "Short Description", type: "textarea", rows: 2, required: true },
      { k: "description", label: "Description", type: "textarea", rows: 6, required: true },
      { k: "features", label: "Key Features", type: "lines", hint: "one on each line" },
      { k: "applications", label: "Suitable Applications", type: "lines", hint: "one on each line" } ] },
    { title: "3. Technical Information", fields: [
      { k: "configurations", label: "Available Configurations (only if confirmed)", type: "lines", hint: "one on each line" },
      { k: "specs", label: "Technical Specifications (only verified)", type: "lines", hint: "one per line like: Label: value" },
      { k: "relatedServices", label: "Related Service Slugs", type: "lines", hint: "one per line, example: elevator-installation" } ] },
    seo,
    { title: "5. Publishing", fields: [{ k: "published", label: "Published (visible on the website)", type: "checkbox", default: true }] },
  ] },
  maintenance: { title: "Maintenance Plans", singular: "Plan", thumb: null, titleKey: "name", sub: ["price"], flags: ["published", "popular"], publicPath: null, sections: [
    { title: "Plan Details", fields: [
      { k: "name", label: "Plan Name", type: "text", required: true },
      { k: "description", label: "Description", type: "textarea", rows: 2 },
      { k: "includes", label: "Included Services", type: "lines", hint: "one on each line" },
      { k: "frequency", label: "Inspection Frequency", type: "text" },
      { k: "support", label: "Support Details", type: "text" },
      { k: "price", label: "Price (or Request a Quote)", type: "text", default: "Request a Quote" },
      { k: "order", label: "Order", type: "number" } ] },
    { title: "Publishing", fields: [{ k: "published", label: "Published", type: "checkbox", default: true }, { k: "popular", label: "Highlight as most chosen", type: "checkbox" }] },
  ] },
  settings: { title: "Website Settings", single: true, sections: [
    { title: "Company", fields: [
      { k: "companyName", label: "Company Name", type: "text", required: true },
      { k: "description", label: "Company Description", type: "textarea", rows: 3 },
      { k: "logo", label: "Logo", type: "image" } ] },
    { title: "Contact Details", fields: [
      { k: "phone", label: "Phone", type: "text", hint: "Example: 0300 1234567" },
      { k: "email", label: "Email", type: "text" },
      { k: "whatsapp", label: "WhatsApp Number", type: "text", hint: "With country code, digits only. Example: 923001234567" },
      { k: "address", label: "Office Address (shows the map when filled)", type: "text" },
      { k: "hours", label: "Business Hours", type: "text", hint: "Example: Mon-Sat 9am to 6pm" } ] },
    { title: "Service Cities", fields: [{ k: "cities", label: "Service Cities", type: "lines", hint: "one city name on each line. Leave empty to show all 15 cities." }] },
    { title: "Social Links", fields: ["facebook", "instagram", "linkedin", "youtube"].map((k) => ({ k, label: k[0].toUpperCase() + k.slice(1) + " link", type: "text", hint: "https://..." })) },
    { title: "Footer and SEO", fields: [
      { k: "footerText", label: "Footer Information", type: "text" },
      { k: "seoTitle", label: "Default SEO Title", type: "text" },
      { k: "seoDescription", label: "Default SEO Description", type: "textarea", rows: 2 } ] },
  ] },
};
