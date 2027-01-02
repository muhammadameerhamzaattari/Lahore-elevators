import { z } from "zod";
export const img = z.string().trim().refine((v) => v === "" || /^https:\/\//.test(v) || v.startsWith("/images/"), "Image link must start with https://");
const list = z.array(z.string().trim().min(1).max(250)).max(40).default([]);
const t = (max, min = 0) => z.string().trim().min(min).max(max).default("");
const seo = { seoTitle: t(70), seoDescription: t(170), seoKeywords: t(250) };
export const loginSchema = z.object({ email: z.string().trim().email("Enter a correct email"), password: z.string().min(1, "Enter your password") });
export const profileSchema = z.object({ name: z.string().trim().min(2).max(60).optional(), currentPassword: z.string().optional(), newPassword: z.string().min(8, "New password needs 8 or more characters").max(100).optional() });
export const projectSchema = z.object({
  title: t(120, 3), category: t(60, 2), buildingType: t(60), elevatorType: t(80), location: t(120, 2), date: t(40), clientName: t(80),
  short: t(200, 10), description: t(6000, 20), work: list, technical: t(1500), image: img.default(""), gallery: z.array(img).max(6).default([]),
  ...seo, featured: z.boolean().default(false), published: z.boolean().default(true),
});
export const serviceSchema = z.object({
  title: t(120, 3), category: t(80, 2), short: t(220, 10), description: t(6000, 20), benefits: list, applications: list, buildingTypes: list,
  image: img.default(""), order: z.coerce.number().default(0), ...seo, published: z.boolean().default(true),
});
export const elevatorSchema = z.object({
  title: t(120, 3), short: t(220, 10), description: t(6000, 20), features: list, applications: list, configurations: list, specs: list, relatedServices: list,
  image: img.default(""), order: z.coerce.number().default(0), ...seo, published: z.boolean().default(true),
});
export const planSchema = z.object({
  name: t(80, 2), description: t(500), includes: list, frequency: t(200), support: t(300), price: t(80), popular: z.boolean().default(false), order: z.coerce.number().default(0), published: z.boolean().default(true),
});
export const settingsSchema = z.object({
  companyName: t(80, 2), description: t(400), phone: t(30), email: z.string().trim().email().or(z.literal("")).default(""), whatsapp: t(20), address: t(250), hours: t(150),
  cities: list, facebook: t(200), instagram: t(200), linkedin: t(200), youtube: t(200), footerText: t(300), seoTitle: t(70), seoDescription: t(170), logo: img.default(""),
});
const reviewBase = { name: z.string().trim().min(2, "Enter your name").max(80), city: z.string().trim().max(60).default(""), projectType: z.string().trim().max(80).default(""), rating: z.coerce.number().int().min(1, "Choose a rating").max(5), message: z.string().trim().min(10, "Write a little more").max(1000) };
export const publicReviewSchema = z.object({ ...reviewBase, website: z.string().max(0).optional() });
export const adminReviewSchema = z.object({ ...reviewBase, status: z.enum(["pending", "approved", "rejected"]).default("approved") });
// Pakistan phone numbers: 03xx-xxxxxxx (mobile) or 042-xxxxxxxx (landline), also with +92
export const pkPhone = /^(?:\+92|0092|92|0)\d{10}$/;
export const messageSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().transform((v) => v.replace(/[\s-]/g, "")).refine((v) => pkPhone.test(v), "Enter a correct Pakistan phone number"),
  email: z.string().trim().email("Enter a correct email").or(z.literal("")).default(""),
  city: z.string().trim().max(60).default(""), buildingType: z.string().trim().max(60).default(""), service: z.string().trim().max(120).default(""), elevatorType: z.string().trim().max(80).default(""),
  message: z.string().trim().min(10, "Write a short message").max(2000), website: z.string().max(0).optional(),
});
