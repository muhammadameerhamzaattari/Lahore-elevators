import { handle, json, http, needAdmin } from "@/lib/api";
import { cloudinaryReady, uploadImage } from "@/lib/cloudinary";
export const runtime = "nodejs";
export const POST = handle(async (req) => {
  await needAdmin();
  if (!cloudinaryReady()) throw http(503, "Cloudinary is not set yet. Add the keys in .env.local, or paste an image link instead.");
  const file = (await req.formData()).get("file");
  if (!file || typeof file === "string") throw http(400, "Please choose an image");
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw http(400, "Only JPG, PNG or WEBP images are allowed");
  if (file.size > 4 * 1024 * 1024) throw http(400, "Image must be smaller than 4 MB");
  return json({ url: await uploadImage(Buffer.from(await file.arrayBuffer())) });
});
