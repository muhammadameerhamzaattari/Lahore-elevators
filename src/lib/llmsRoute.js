import { buildLlms } from "./llms";
import { getSettings, getServices, getElevators, getProjects } from "./data";
import { pickCities } from "@/components/CitiesSection";
import { categories } from "@/data/categories";
import { siteUrl } from "./settings";
export async function llmsResponse(full) {
  const [s, services, elevators, projects] = await Promise.all([getSettings(), getServices(), getElevators(), getProjects()]);
  const body = buildLlms({ siteUrl, s, categories, services, elevators, projects, cities: pickCities(s), full });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" } });
}