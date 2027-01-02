import mongoose from "mongoose";
const schema = new mongoose.Schema({
  key: { type: String, default: "main", unique: true },
  companyName: String, description: String, phone: String, email: String, whatsapp: String, address: String, hours: String,
  cities: [String], facebook: String, instagram: String, linkedin: String, youtube: String, footerText: String, seoTitle: String, seoDescription: String, logo: String,
}, { timestamps: true });
export default mongoose.models.WebsiteSetting || mongoose.model("WebsiteSetting", schema);
