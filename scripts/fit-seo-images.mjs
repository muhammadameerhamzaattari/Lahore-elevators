/**
 * Resize the SEO WebP images to the correct sizes
 * and put them into public/images/ (ready for the website).
 *
 * Run:  node scripts/fit-seo-images.mjs
 */

import { readdir, mkdir, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const srcDir = "public/images-seo";   // where convert-to-seo-webp put the files
const outRoot = "public/images";      // final location for the website

// SEO filename → [width, height]
const sizeMap = {
  // Core
  "elevator-company-lahore-hero":                [1920, 1080],
  "elevator-technicians-installing-lift-lahore": [1200, 900],
  "elevator-company-lahore-cta":                 [1920, 1080],

  // Categories (full width banners)
  "elevator-installation-service-lahore":        [1920, 1080],
  "elevator-maintenance-service-lahore":         [1920, 1080],
  "elevator-modernization-upgrade-lahore":       [1920, 1080],
  "passenger-elevator-installation-lahore":      [1920, 1080],
  "stair-lift-accessibility-lahore":             [1920, 1080],
  "escalator-installation-lahore":               [1920, 1080],

  // Elevator type pages
  "home-lift-installation-lahore":               [1200, 800],
  "home-lift-villa-installation-lahore":         [1200, 800],
  "commercial-elevator-installation-lahore":     [1200, 800],
  "freight-goods-lift-installation-lahore":      [1200, 800],
  "hospital-bed-elevator-lahore":                [1200, 800],
  "panoramic-capsule-elevator-lahore":           [1200, 800],
  "hydraulic-elevator-lahore":                   [1200, 800],
  "mrl-elevator-machine-room-less-lahore":       [1200, 800],

  // Project galleries (hero = 1920x1080, rest = 1200x800)
  "glass-elevator-shopping-plaza-lahore-01":     [1920, 1080],
  "glass-elevator-shopping-plaza-lahore-02":     [1200, 800],
  "glass-elevator-shopping-plaza-lahore-03":     [1200, 800],
  "glass-elevator-shopping-plaza-lahore-04":     [1200, 800],
  "glass-elevator-shopping-plaza-lahore-05":     [1200, 800],
  "glass-elevator-shopping-plaza-lahore-06":     [1200, 800],
  "glass-elevator-shopping-plaza-lahore-07":     [1200, 800],

  "home-lift-villa-dha-lahore-01":               [1920, 1080],
  "home-lift-villa-dha-lahore-02":               [1200, 800],
  "home-lift-villa-dha-lahore-03":               [1200, 800],
  "home-lift-villa-dha-lahore-04":               [1200, 800],
  "home-lift-villa-dha-lahore-05":               [1200, 800],
  "home-lift-villa-dha-lahore-06":               [1200, 800],
  "home-lift-villa-dha-lahore-07":               [1200, 800],

  "hospital-elevator-johar-town-lahore-01":      [1920, 1080],
  "hospital-elevator-johar-town-lahore-02":      [1200, 800],
  "hospital-elevator-johar-town-lahore-03":      [1200, 800],
  "hospital-elevator-johar-town-lahore-04":      [1200, 800],
  "hospital-elevator-johar-town-lahore-05":      [1200, 800],
  "hospital-elevator-johar-town-lahore-06":      [1200, 800],
  "hospital-elevator-johar-town-lahore-07":      [1200, 800],

  "passenger-elevator-plaza-gulberg-lahore-01":  [1920, 1080],
  "passenger-elevator-plaza-gulberg-lahore-02":  [1200, 800],
  "passenger-elevator-plaza-gulberg-lahore-03":  [1200, 800],
  "passenger-elevator-plaza-gulberg-lahore-04":  [1200, 800],
  "passenger-elevator-plaza-gulberg-lahore-05":  [1200, 800],
  "passenger-elevator-plaza-gulberg-lahore-06":  [1200, 800],
  "passenger-elevator-plaza-gulberg-lahore-07":  [1200, 800],

  "elevator-modernization-cabin-lahore-01":      [1920, 1080],
  "elevator-modernization-cabin-lahore-02":      [1200, 800],
  "elevator-modernization-cabin-lahore-03":      [1200, 800],
  "elevator-modernization-cabin-lahore-04":      [1200, 800],
  "elevator-modernization-cabin-lahore-05":      [1200, 800],
  "elevator-modernization-cabin-lahore-06":      [1200, 800],
  "elevator-modernization-cabin-lahore-07":      [1200, 800],

  "escalator-mall-lahore-01":                    [1920, 1080],
  "escalator-mall-lahore-02":                    [1200, 800],
  "escalator-mall-lahore-03":                    [1200, 800],
  "escalator-mall-lahore-04":                    [1200, 800],
  "escalator-mall-lahore-05":                    [1200, 800],
  "escalator-mall-lahore-06":                    [1200, 800],
  "escalator-mall-lahore-07":                    [1200, 800],

  // Cities
  "lahore-city-skyline-elevators":               [1200, 800],
  "islamabad-city-faisal-mosque-elevators":      [1200, 800],
  "rawalpindi-city-elevators":                   [1200, 800],
  "karachi-city-skyline-elevators":              [1200, 800],
  "faisalabad-clock-tower-elevators":            [1200, 800],
  "multan-city-elevators":                       [1200, 800],
  "gujranwala-city-elevators":                   [1200, 800],
  "sialkot-city-elevators":                      [1200, 800],
  "peshawar-city-elevators":                     [1200, 800],
  "quetta-city-elevators":                       [1200, 800],
  "hyderabad-sindh-city-elevators":              [1200, 800],
  "sargodha-city-elevators":                     [1200, 800],
  "bahawalpur-noor-mahal-elevators":             [1200, 800],
  "sahiwal-city-elevators":                      [1200, 800],
  "abbottabad-city-elevators":                   [1200, 800],
};

async function exists(p) {
  return access(p).then(() => true, () => false);
}

async function main() {
  if (!(await exists(srcDir))) {
    console.error(`Folder not found: ${srcDir}`);
    console.error("Run convert-to-seo-webp.mjs first.");
    process.exit(1);
  }

  const files = (await readdir(srcDir)).filter((f) => f.endsWith(".webp"));
  await mkdir(outRoot, { recursive: true });

  let ok = 0, skip = 0, fail = 0;

  for (const file of files) {
    const name = file.replace(/\.webp$/i, "");
    const size = sizeMap[name];

    if (!size) {
      console.log(`SKIP  ${file}  (no size defined)`);
      skip++;
      continue;
    }

    const [w, h] = size;
    const dest = path.join(outRoot, file);

    try {
      await sharp(path.join(srcDir, file))
        .rotate()
        .resize(w, h, { fit: "cover", position: sharp.strategy.attention })
        .webp({ quality: 82, effort: 4 })
        .toFile(dest);

      console.log(`OK    ${file}  →  ${w}x${h}`);
      ok++;
    } catch (e) {
      console.log(`FAIL  ${file}  – ${e.message}`);
      fail++;
    }
  }

  console.log(`\nDone: ${ok} fitted, ${skip} skipped, ${fail} failed.`);
  console.log(`Final images are in: ${outRoot}/`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});