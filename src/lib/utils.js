export const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "project";
export const lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);
