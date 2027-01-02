import { siteUrl } from "@/lib/settings";
import { getServices, getElevators, getProjects } from "@/lib/data";
export const revalidate = 3600;
export default async function sitemap() {
  const now = new Date(), [services, elevators, projects] = await Promise.all([getServices(), getElevators(), getProjects()]);
  const pages = ["", "/about", "/services", "/elevators", "/projects", "/maintenance", "/contact", "/reviews", "/faq", "/privacy-policy", "/terms-and-conditions"].map((p) => ({ url: siteUrl + p, lastModified: now, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
  const dyn = (base, list, pr) => list.map((x) => ({ url: `${siteUrl}${base}/${x.slug}`, lastModified: x.updatedAt ? new Date(x.updatedAt) : now, changeFrequency: "monthly", priority: pr }));
  return [...pages, ...dyn("/services", services, 0.8), ...dyn("/elevators", elevators, 0.8), ...dyn("/projects", projects, 0.8)];
}
