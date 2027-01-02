// Downloads free elevator photos for every photo slot that is still empty. Existing photos are never touched.
// Source (chosen automatically):
//   PIXABAY_API_KEY in .env.local  -> Pixabay (free key: https://pixabay.com/api/docs/ , log in and the key is shown on that page)
//   PEXELS_API_KEY  in .env.local  -> Pexels
//   no key at all                  -> Openverse (only CC0 / public-domain photos, no sign-up, but fewer and smaller results)
// Run:  npm run download-photos      then:  npm run fit-images
import dotenv from "dotenv";
import { readdir, readFile, writeFile, appendFile, access, mkdir } from "node:fs/promises";
import path from "node:path";
dotenv.config({ path: ".env.local" });
const { PIXABAY_API_KEY: pix, PEXELS_API_KEY: pex } = process.env;
const fatal = (m) => Object.assign(new Error(m), { fatal: true });
const get = async (url, headers) => { const r = await fetch(url, { headers, signal: AbortSignal.timeout(25000) }); if (r.status === 401 || r.status === 400 && pix) throw fatal("The API key is not correct."); if (r.status === 429) throw fatal("Daily/hourly limit reached. Wait a while and run the command again."); if (!r.ok) throw new Error(`Search failed (${r.status})`); return r.json(); };
const providers = {
  pixabay: { name: "Pixabay", search: async (q) => ((await get(`https://pixabay.com/api/?key=${pix}&q=${encodeURIComponent(q.slice(0, 100))}&image_type=photo&orientation=horizontal&safesearch=true&min_width=1200&per_page=40`)).hits || []).map((h) => ({ id: h.id, url: h.largeImageURL, credit: h.user, page: h.pageURL })) },
  pexels: { name: "Pexels", search: async (q) => ((await get(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=40&orientation=landscape`, { Authorization: pex })).photos || []).map((p) => ({ id: p.id, url: p.src.large2x || p.src.large, credit: p.photographer, page: p.url })) },
  openverse: { name: "Openverse (CC0 / public domain)", search: async (q) => ((await get(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&license=cc0,pdm&category=photograph&mature=false&page_size=40`)).results || []).filter((p) => (p.width || 0) >= 1000).map((p) => ({ id: p.id, url: p.url, credit: p.creator || "unknown", page: p.foreign_landing_url })) },
};
const src = pix ? providers.pixabay : pex ? providers.pexels : providers.openverse;
console.log(`Photo source: ${src.name}`);
const rows = JSON.parse(await readFile("scripts/image-list.json", "utf8"));
await mkdir("my-photos", { recursive: true });
const have = (await readdir("my-photos")).map((f) => f.replace(/\.[^.]+$/, "").toLowerCase());
const exists = (p) => access(p).then(() => true, () => false);
const todo = [];
for (const r of rows) if (!have.includes(r[0].toLowerCase()) && !(await exists(path.join("public", "images", r[1])))) todo.push(r);
console.log(`${rows.length - todo.length} photos already there, ${todo.length} to download.`);
const cache = new Map(), used = new Set();
async function find(q) {
  if (!cache.has(q)) { let list = await src.search(q); if (!list.length && q.split(" ").length > 2) list = await src.search(q.split(" ").slice(0, 2).join(" ")); cache.set(q, list); }
  return cache.get(q);
}
let ok = 0, fail = 0, streak = 0;
for (const [name, , , query] of todo) {
  try {
    const list = await find(query), photo = list.find((p) => !used.has(p.id)) || list[0];
    if (!photo) { console.log(`NO RESULT  ${name} (${query}) - add this photo by hand`); fail++; continue; }
    used.add(photo.id);
    const img = await fetch(photo.url, { signal: AbortSignal.timeout(30000) });
    const buf = Buffer.from(await img.arrayBuffer());
    if (!img.ok || buf.length < 5000) throw new Error("Download failed");
    await writeFile(path.join("my-photos", `${name}.jpg`), buf);
    await appendFile("my-photos/CREDITS.txt", `${name}.jpg - ${src.name} - ${photo.credit} - ${photo.page}\n`);
    ok++; streak = 0; console.log(`OK  ${name}`);
  } catch (e) {
    if (e.fatal) { console.log(e.message); break; }
    fail++; streak++; console.log(`FAILED  ${name} - ${e.message}`);
    if (streak >= 5) { console.log("Cannot reach the photo website. Check your internet or try a VPN, then run the command again."); break; }
  }
}
console.log(`\nDone: ${ok} downloaded, ${fail} failed. Next: npm run fit-images`);
process.exit(0);