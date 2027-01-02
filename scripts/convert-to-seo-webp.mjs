/**
 * Convert all images in my-photos/ → WebP + SEO names
 * Run:  node convert-to-seo-webp.mjs
 * Output: public/images-seo/
 */

import { readdir, mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const srcDir = process.argv[2] || "my-photos";
const outRoot = "public/images-seo";

// ── Old filename (without extension) → new SEO name ──────────────────────────
const seoMap = {
  // Core pages
  "hero":                              "elevator-company-lahore-hero",
  "about":                             "elevator-technicians-installing-lift-lahore",
  "cta":                               "elevator-company-lahore-cta",

  // Categories
  "cat-installation-design":           "elevator-installation-service-lahore",
  "cat-maintenance-repair":            "elevator-maintenance-service-lahore",
  "cat-modernization-upgrades":        "elevator-modernization-upgrade-lahore",
  "cat-passenger-commercial-elevators":"passenger-elevator-installation-lahore",
  "cat-stair-lifts-accessibility":     "stair-lift-accessibility-lahore",
  "cat-escalators-specialized-lifts":  "escalator-installation-lahore",

  // Elevator types
  "elevator-passenger-elevators":      "passenger-elevator-installation-lahore",
  "elevator-residential-elevators":    "home-lift-installation-lahore",
  "elevator-commercial-elevators":     "commercial-elevator-installation-lahore",
  "elevator-freight-goods-elevators":  "freight-goods-lift-installation-lahore",
  "elevator-hospital-bed-elevators":   "hospital-bed-elevator-lahore",
  "elevator-panoramic-glass-elevators":"panoramic-capsule-elevator-lahore",
  "elevator-hydraulic-elevators":      "hydraulic-elevator-lahore",
  "elevator-mrl-elevators":            "mrl-elevator-machine-room-less-lahore",
  "elevator-home-elevators":           "home-lift-villa-installation-lahore",

  // Project: Glass elevator shopping plaza
  "glass-elevator-shopping-plaza-0":   "glass-elevator-shopping-plaza-lahore-01",
  "glass-elevator-shopping-plaza-1":   "glass-elevator-shopping-plaza-lahore-02",
  "glass-elevator-shopping-plaza-2":   "glass-elevator-shopping-plaza-lahore-03",
  "glass-elevator-shopping-plaza-3":   "glass-elevator-shopping-plaza-lahore-04",
  "glass-elevator-shopping-plaza-4":   "glass-elevator-shopping-plaza-lahore-05",
  "glass-elevator-shopping-plaza-5":   "glass-elevator-shopping-plaza-lahore-06",
  "glass-elevator-shopping-plaza-6":   "glass-elevator-shopping-plaza-lahore-07",

  // Project: Residential lift villa
  "residential-lift-villa-0":          "home-lift-villa-dha-lahore-01",
  "residential-lift-villa-1":          "home-lift-villa-dha-lahore-02",
  "residential-lift-villa-2":          "home-lift-villa-dha-lahore-03",
  "residential-lift-villa-3":          "home-lift-villa-dha-lahore-04",
  "residential-lift-villa-4":          "home-lift-villa-dha-lahore-05",
  "residential-lift-villa-5":          "home-lift-villa-dha-lahore-06",
  "residential-lift-villa-6":          "home-lift-villa-dha-lahore-07",

  // Project: Hospital bed lift
  "hospital-bed-lift-0":               "hospital-elevator-johar-town-lahore-01",
  "hospital-bed-lift-1":               "hospital-elevator-johar-town-lahore-02",
  "hospital-bed-lift-2":               "hospital-elevator-johar-town-lahore-03",
  "hospital-bed-lift-3":               "hospital-elevator-johar-town-lahore-04",
  "hospital-bed-lift-4":               "hospital-elevator-johar-town-lahore-05",
  "hospital-bed-lift-5":               "hospital-elevator-johar-town-lahore-06",
  "hospital-bed-lift-6":               "hospital-elevator-johar-town-lahore-07",

  // Project: Office tower passenger lifts
  "office-tower-passenger-lifts-0":    "passenger-elevator-plaza-gulberg-lahore-01",
  "office-tower-passenger-lifts-1":    "passenger-elevator-plaza-gulberg-lahore-02",
  "office-tower-passenger-lifts-2":    "passenger-elevator-plaza-gulberg-lahore-03",
  "office-tower-passenger-lifts-3":    "passenger-elevator-plaza-gulberg-lahore-04",
  "office-tower-passenger-lifts-4":    "passenger-elevator-plaza-gulberg-lahore-05",
  "office-tower-passenger-lifts-5":    "passenger-elevator-plaza-gulberg-lahore-06",
  "office-tower-passenger-lifts-6":    "passenger-elevator-plaza-gulberg-lahore-07",

  // Project: Old lift modernization
  "old-lift-modernization-0":          "elevator-modernization-cabin-lahore-01",
  "old-lift-modernization-1":          "elevator-modernization-cabin-lahore-02",
  "old-lift-modernization-2":          "elevator-modernization-cabin-lahore-03",
  "old-lift-modernization-3":          "elevator-modernization-cabin-lahore-04",
  "old-lift-modernization-4":          "elevator-modernization-cabin-lahore-05",
  "old-lift-modernization-5":          "elevator-modernization-cabin-lahore-06",
  "old-lift-modernization-6":          "elevator-modernization-cabin-lahore-07",

  // Project: Mall escalators
  "mall-escalators-0":                 "escalator-mall-lahore-01",
  "mall-escalators-1":                 "escalator-mall-lahore-02",
  "mall-escalators-2":                 "escalator-mall-lahore-03",
  "mall-escalators-3":                 "escalator-mall-lahore-04",
  "mall-escalators-4":                 "escalator-mall-lahore-05",
  "mall-escalators-5":                 "escalator-mall-lahore-06",
  "mall-escalators-6":                 "escalator-mall-lahore-07",

  // Cities (correct names)
  "city-lahore":                       "lahore-city-skyline-elevators",
  "city-islamabad":                    "islamabad-city-faisal-mosque-elevators",
  "city-rawalpindi":                   "rawalpindi-city-elevators",
  "city-karachi":                      "karachi-city-skyline-elevators",
  "city-faisalabad":                   "faisalabad-clock-tower-elevators",
  "city-multan":                       "multan-city-elevators",
  "city-gujranwala":                   "gujranwala-city-elevators",
  "city-sialkot":                      "sialkot-city-elevators",
  "city-peshawar":                     "peshawar-city-elevators",
  "city-quetta":                       "quetta-city-elevators",
  "city-hyderabad":                    "hyderabad-sindh-city-elevators",
  "city-sargodha":                     "sargodha-city-elevators",
  "city-bahawalpur":                   "bahawalpur-noor-mahal-elevators",
  "city-sahiwal":                      "sahiwal-city-elevators",
  "city-abbottabad":                   "abbottabad-city-elevators",

  // Extra / misspelled city files that exist in your folder
  "lahore":                            "lahore-city-skyline-elevators",
  "islamabad":                         "islamabad-city-faisal-mosque-elevators",
  "karachi":                           "karachi-city-skyline-elevators",
  "faisalabad":                        "faisalabad-clock-tower-elevators",
  "gujranwala":                        "gujranwala-city-elevators",
  "peshawar":                          "peshawar-city-elevators",
  "quetta":                            "quetta-city-elevators",
  "abbatabad":                         "abbottabad-city-elevators",
  "hedrabad":                          "hyderabad-sindh-city-elevators",
};

// Preferred sizes (optional). Others keep original size.
const sizeMap = {
  "elevator-company-lahore-hero":                "1920x1080",
  "elevator-technicians-installing-lift-lahore": "1200x900",
  "elevator-company-lahore-cta":                 "1920x1080",
};

async function exists(p) {
  return access(p).then(() => true, () => false);
}

async function main() {
  if (!(await exists(srcDir))) {
    console.error(`Source folder not found: ${srcDir}`);
    process.exit(1);
  }

  const files = (await readdir(srcDir)).filter((f) =>
    /\.(jpe?g|png|webp|avif)$/i.test(f)
  );

  if (!files.length) {
    console.error(`No images found in ${srcDir}`);
    process.exit(1);
  }

  await mkdir(outRoot, { recursive: true });

  const report = [];
  let ok = 0, skip = 0, fail = 0;
  const usedNames = new Set(); // avoid overwriting when two old names map to same SEO name

  for (const file of files) {
    const base = file.replace(/\.[^.]+$/, "").toLowerCase();
    const seoName = seoMap[base];

    if (!seoName) {
      console.log(`SKIP  ${file}  (no SEO mapping)`);
      skip++;
      report.push({ old: file, new: null, status: "no-mapping" });
      continue;
    }

    // If this SEO name was already written, skip duplicate
    if (usedNames.has(seoName)) {
      console.log(`SKIP  ${file}  → ${seoName}.webp already created`);
      skip++;
      report.push({ old: file, new: null, status: "duplicate" });
      continue;
    }

    const outFile = `${seoName}.webp`;
    const dest = path.join(outRoot, outFile);

    try {
      let pipeline = sharp(path.join(srcDir, file)).rotate();

      const size = sizeMap[seoName];
      if (size) {
        const [w, h] = size.split("x").map(Number);
        pipeline = pipeline.resize(w, h, {
          fit: "cover",
          position: sharp.strategy.attention,
        });
      }

      await pipeline.webp({ quality: 82, effort: 4 }).toFile(dest);

      usedNames.add(seoName);
      console.log(`OK    ${file}  →  ${outFile}`);
      ok++;
      report.push({ old: file, new: outFile, status: "converted" });
    } catch (e) {
      console.log(`FAIL  ${file}  – ${e.message}`);
      fail++;
      report.push({ old: file, new: null, status: "error", error: e.message });
    }
  }

  const mapping = Object.fromEntries(
    report.filter((r) => r.new).map((r) => [r.old, r.new])
  );

  await writeFile(
    "seo-rename-report.json",
    JSON.stringify({ summary: { ok, skip, fail }, mapping, details: report }, null, 2)
  );

  console.log(`\nDone: ${ok} converted, ${skip} skipped, ${fail} failed.`);
  console.log(`Output : ${outRoot}/`);
  console.log(`Report : seo-rename-report.json`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});