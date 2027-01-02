// Copies your photos into "my-photos" and gives them the right names automatically (uses the list in scripts/image-list.json).
// Usage:  npm run name-photos -- my-photos            (fills EVERY slot, reusing photos)
//         npm run name-photos -- my-photos --no-reuse   (each photo used once, other slots stay empty for download-photos)
import { readdir, copyFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
const src = process.argv[2];
if (!src) { console.log('Please give the photos folder, for example:\nnpm run name-photos -- my-photos'); process.exit(1); }
const rows = JSON.parse(await readFile("scripts/image-list.json", "utf8")).map((r) => r[0]);
const rank = (n) => (["hero", "about", "cta"].includes(n) ? 0 : n.startsWith("cat-") ? 1 : n.startsWith("elevator-") ? 2 : /-0$/.test(n) ? 3 : n.startsWith("city-") ? 4 : 5);
const names = [...rows].sort((a, b) => rank(a) - rank(b) || rows.indexOf(a) - rows.indexOf(b)); // most important first
const all = (await readdir(src)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort((a, b) => a.localeCompare(b));
if (!all.length) { console.log("No .jpg .png or .webp photos found in that folder."); process.exit(1); }
const base = (f) => f.replace(/\.[^.]+$/, "").toLowerCase();
const plan = [], used = new Set();
for (const n of names) { const f = all.find((x) => base(x) === n); if (f) { used.add(f); plan.push([n, f]); } } // already named correctly
const pool = all.filter((f) => !used.has(f)), pick = pool.length ? pool : all;
const reuse = !process.argv.includes("--no-reuse");
const empty = names.filter((n) => !plan.some((p) => p[0] === n));
(reuse ? empty : empty.slice(0, pool.length)).forEach((n, i) => plan.push([n, pick[i % pick.length]]));
await mkdir("my-photos", { recursive: true });
for (const [n, f] of plan) {
  const from = path.resolve(src, f), to = path.resolve("my-photos", n + path.extname(f).toLowerCase());
  if (from.toLowerCase() !== to.toLowerCase()) await copyFile(from, to); // skip files that already have the right name
}
console.log(`${plan.length} photos named in my-photos. Next: npm run fit-images`);