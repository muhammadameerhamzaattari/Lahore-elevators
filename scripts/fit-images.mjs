// Put your downloaded photos in the "my-photos" folder (names are listed in IMAGES-GUIDE.md), then run: npm run fit-images
// Each photo is cropped and resized to the right size and saved in public/images.
import { readdir, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const list = JSON.parse(await readFile("scripts/image-list.json", "utf8"));
const files = await readdir("my-photos").catch(() => []);
const find = (name) => files.find((f) => /\.(jpe?g|png|webp|avif)$/i.test(f) && f.replace(/\.[^.]+$/, "").toLowerCase() === name.toLowerCase());
let done = 0; const missing = [];
for (const [name, out, size] of list) {
  const src = find(name);
  if (!src) { missing.push(name); continue; }
  const [w, h] = size.split(" x ").map(Number);
  const dest = path.join("public", "images", out);
  await mkdir(path.dirname(dest), { recursive: true });
  try { await sharp(path.join("my-photos", src)).rotate().resize(w, h, { fit: "cover", position: sharp.strategy.attention }).jpeg({ quality: 82, mozjpeg: true }).toFile(dest); done++; console.log("OK", out); }
  catch (e) { console.log("FAILED", src, "-", e.message); }
}
console.log(`\n${done} photo(s) ready in public/images.${missing.length ? ` ${missing.length} not found yet in my-photos (see IMAGES-GUIDE.md).` : ""}`);
