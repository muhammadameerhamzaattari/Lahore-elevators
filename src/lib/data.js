import { connectDB } from "./db";
import Project from "@/models/Project";
import Service from "@/models/Service";
import ElevatorSolution from "@/models/ElevatorSolution";
import MaintenancePlan from "@/models/MaintenancePlan";
import Review from "@/models/Review";
import WebsiteSetting from "@/models/WebsiteSetting";
import { services as demoServices } from "@/data/services";
import { elevators as demoElevators } from "@/data/elevators";
import { projects as demoProjects } from "@/data/projects";
import { plans as demoPlans } from "@/data/plans";
import { defaults } from "./settings";
import { categories } from "@/data/categories";
// Public data. Without MONGODB_URI (or if the database is down) the demo data is shown so the site is never empty.
const live = () => !!process.env.MONGODB_URI;
const plain = (x) => JSON.parse(JSON.stringify(x));
const withId = (x) => ({ ...x, id: String(x._id || x.slug || x.name) });
async function load(Model, demo, query, sort) {
  if (!live()) return demo.map(withId);
  try { await connectDB(); return plain(await Model.find(query).sort(sort).lean()).map(withId); }
  catch (e) { console.error(e); return demo.map(withId); }
}
export const getServices = async () => {
  const l = await load(Service, demoServices, { published: true }, { order: 1, createdAt: 1 });
  return l.map((s) => ({ ...s, image: s.image || categories.find((c) => c.slug === s.category)?.image || "/images/fallback.svg" }));
};
export const getService = async (slug) => (await getServices()).find((s) => s.slug === slug) || null;
export const getElevators = async () => (await load(ElevatorSolution, demoElevators, { published: true }, { order: 1, createdAt: 1 })).map((e) => ({ ...e, image: e.image || "/images/fallback.svg" }));
export const getElevator = async (slug) => (await getElevators()).find((e) => e.slug === slug) || null;
const normProject = (p) => ({ ...p, image: p.image || "/images/fallback.svg", work: p.work || [], gallery: (p.gallery || []).filter(Boolean).map((g, i) => (typeof g === "string" ? { src: g, alt: `${p.title} - photo ${i + 1}` } : g)) });
export const getProjects = async () => (await load(Project, demoProjects, { published: true }, { featured: -1, createdAt: -1 })).map(normProject);
export const getProject = async (slug) => (await getProjects()).find((p) => p.slug === slug) || null;
export const getPlans = () => load(MaintenancePlan, demoPlans, { published: true }, { order: 1, createdAt: 1 });
export async function getReviews(limit = 0) {
  if (!live()) return [];
  try { await connectDB(); const q = Review.find({ status: "approved" }).sort({ createdAt: -1 }); if (limit) q.limit(limit); return plain(await q.lean()).map(withId); }
  catch (e) { console.error(e); return []; }
}
export async function getSettings() {
  if (!live()) return defaults;
  try { await connectDB(); const s = plain(await WebsiteSetting.findOne({ key: "main" }).lean()) || {}; const out = { ...defaults }; for (const k of Object.keys(defaults)) if (s[k] !== undefined && s[k] !== "" && !(Array.isArray(s[k]) && !s[k].length)) out[k] = s[k]; return out; }
  catch (e) { console.error(e); return defaults; }
}
