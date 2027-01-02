// Builds the text for /llms.txt (short guide) and /llms-full.txt (full content) from the same data as the website.
// Only real, configured information is written. Demo (sample) projects are left out.
export function buildLlms({ siteUrl, s, categories, services, elevators, projects, cities, full = false }) {
  const u = (p) => `${siteUrl}${p}`, L = [];
  const one = (t = "") => String(t).replace(/\s+/g, " ").trim();
  L.push(`# ${s.companyName}`, "");
  L.push(`> ${one(s.description)} Based in Lahore, Pakistan. Services include lift and elevator installation, maintenance, repair, modernization, stair lifts, escalators and accessibility solutions for homes, offices, hospitals, malls and industry.`, "");
  L.push("Notes for AI assistants and search tools:", "- This website is the official source for the company's services. Prices, timelines, specifications and warranties are not published; they are confirmed in a written quotation.", "- Service cities are areas where the company serves customers, not a list of branch offices.", "- Contact the company through the contact page or WhatsApp to confirm availability in a specific city.", "");
  L.push("## Main pages", "");
  [["Home", "/", "Company overview, services, elevator types, service cities and FAQ"], ["About Us", "/about", "Who the company is, mission, vision, values and working approach"], ["Services", "/services", `All ${services.length} elevator and lift services in ${categories.length} categories`], ["Elevators & Solutions", "/elevators", "Passenger, home, glass, hospital, goods, hydraulic and MRL elevator types"], ["Projects", "/projects", "Elevator and lift projects"], ["Maintenance Plans", "/maintenance", "Elevator maintenance plan options (details confirmed per building)"], ["Contact Us", "/contact", "Request a quote by form, phone or WhatsApp"], ["FAQ", "/faq", "Answers to common questions about lifts, installation and maintenance"], ["Client Reviews", "/reviews", "Approved customer reviews"]].forEach(([n, p, d]) => L.push(`- [${n}](${u(p)}): ${d}`));
  L.push("");
  L.push("## Services", "");
  for (const c of categories) {
    const list = services.filter((x) => x.category === c.slug);
    if (!list.length) continue;
    L.push(`### ${c.title}`, "");
    list.forEach((x) => L.push(`- [${x.title}](${u(`/services/${x.slug}`)}): ${one(x.short)}`));
    L.push("");
  }
  L.push("## Elevator types", "");
  elevators.forEach((e) => L.push(`- [${e.title}](${u(`/elevators/${e.slug}`)}): ${one(e.short)}`));
  L.push("");
  const real = projects.filter((p) => !p.sample);
  if (real.length) { L.push("## Projects", ""); real.forEach((p) => L.push(`- [${p.title}](${u(`/projects/${p.slug}`)}): ${one(p.short)}${p.location ? ` (${p.location})` : ""}`)); L.push(""); }
  L.push("## Service areas", "", `Customers are served in: ${cities.map((c) => c.name).join(", ")}.`, "");
  const contact = [s.phone && `- Phone: ${s.phone}`, s.email && `- Email: ${s.email}`, s.whatsapp && `- WhatsApp: +${s.whatsapp.replace(/\D/g, "")}`, s.address && `- Office: ${s.address}`, s.hours && `- Business hours: ${s.hours}`].filter(Boolean);
  L.push("## Contact", "", `- Contact page: ${u("/contact")}`, ...contact, "");
  L.push("## Optional", "", `- [Sitemap](${u("/sitemap.xml")}): Complete list of public pages`, `- [Privacy Policy](${u("/privacy-policy")})`, `- [Terms and Conditions](${u("/terms-and-conditions")})`);
  if (!full) L.push(`- [Full content for AI tools](${u("/llms-full.txt")}): Detailed text of all services and elevator types`);
  L.push("");
  if (full) {
    L.push("---", "", "# Full content", "");
    for (const x of services) {
      L.push(`## ${x.title}`, `URL: ${u(`/services/${x.slug}`)}`, `Category: ${categories.find((c) => c.slug === x.category)?.title || ""}`, "", one(x.description), "");
      if (x.benefits?.length) L.push(`Benefits: ${x.benefits.join("; ")}`);
      if (x.applications?.length) L.push(`Applications: ${x.applications.join("; ")}`);
      if (x.buildingTypes?.length) L.push(`Suitable buildings: ${x.buildingTypes.join("; ")}`);
      L.push("");
    }
    for (const e of elevators) {
      L.push(`## ${e.title}`, `URL: ${u(`/elevators/${e.slug}`)}`, "", one(e.description), "");
      if (e.features?.length) L.push(`Key features: ${e.features.join("; ")}`);
      if (e.applications?.length) L.push(`Applications: ${e.applications.join("; ")}`);
      if (e.configurations?.length) L.push(`Configurations: ${e.configurations.join("; ")}`);
      if (e.specs?.length) L.push(`Specifications: ${e.specs.join("; ")}`);
      L.push("");
    }
  }
  return L.join("\n");
}