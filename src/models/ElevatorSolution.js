import mongoose from "mongoose";
const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 }, slug: { type: String, required: true, unique: true, index: true },
  short: { type: String, required: true, maxlength: 220 }, description: { type: String, required: true, maxlength: 6000 },
  features: [String], applications: [String], configurations: [String], specs: [String], relatedServices: [String],
  image: { type: String, default: "" }, order: { type: Number, default: 0 },
  seoTitle: { type: String, default: "" }, seoDescription: { type: String, default: "" }, seoKeywords: { type: String, default: "" },
  published: { type: Boolean, default: true, index: true },
}, { timestamps: true });
export default mongoose.models.ElevatorSolution || mongoose.model("ElevatorSolution", schema);
