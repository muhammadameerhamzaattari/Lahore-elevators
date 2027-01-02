import mongoose from "mongoose";
const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 }, slug: { type: String, required: true, unique: true, index: true },
  category: { type: String, required: true, trim: true }, buildingType: { type: String, default: "" }, elevatorType: { type: String, default: "" },
  location: { type: String, required: true, trim: true }, date: { type: String, default: "" }, clientName: { type: String, default: "" },
  short: { type: String, required: true, maxlength: 200 }, description: { type: String, required: true, maxlength: 6000 },
  work: [String], technical: { type: String, default: "" },
  image: { type: String, default: "" }, gallery: [String],
  seoTitle: { type: String, default: "" }, seoDescription: { type: String, default: "" }, seoKeywords: { type: String, default: "" },
  featured: { type: Boolean, default: false }, published: { type: Boolean, default: true, index: true },
}, { timestamps: true });
export default mongoose.models.Project || mongoose.model("Project", schema);
