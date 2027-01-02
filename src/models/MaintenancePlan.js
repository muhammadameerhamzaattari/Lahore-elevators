import mongoose from "mongoose";
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 }, description: { type: String, default: "", maxlength: 500 },
  includes: [String], frequency: { type: String, default: "" }, support: { type: String, default: "" }, price: { type: String, default: "Request a Quote" },
  popular: { type: Boolean, default: false }, order: { type: Number, default: 0 }, published: { type: Boolean, default: true },
}, { timestamps: true });
export default mongoose.models.MaintenancePlan || mongoose.model("MaintenancePlan", schema);
