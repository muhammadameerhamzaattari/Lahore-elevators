import { v2 as cloudinary } from "cloudinary";
export function cloudinaryReady() {
  const { CLOUDINARY_CLOUD_NAME: c, CLOUDINARY_API_KEY: k, CLOUDINARY_API_SECRET: s } = process.env;
  if (!c || !k || !s) return false;
  cloudinary.config({ cloud_name: c, api_key: k, api_secret: s, secure: true });
  return true;
}
export const uploadImage = (buffer) => new Promise((res, rej) => cloudinary.uploader.upload_stream({ folder: "lahore-elevators", resource_type: "image", transformation: [{ width: 2000, crop: "limit" }] }, (e, r) => (e ? rej(e) : res(r.secure_url))).end(buffer));
// Removes images from Cloudinary when a project is deleted
export async function destroyImages(urls = []) {
  if (!cloudinaryReady()) return;
  await Promise.all(urls.filter((u) => u?.includes("res.cloudinary.com")).map((u) => { const m = u.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-z0-9]+$/i); return m ? cloudinary.uploader.destroy(m[1]).catch(() => {}) : null; }));
}
