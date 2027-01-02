import mongoose from "mongoose";
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 }, city: { type: String, default: "", trim: true, maxlength: 60 },
  projectType: { type: String, default: "", trim: true, maxlength: 80 },
  rating: { type: Number, required: true, min: 1, max: 5 }, message: { type: String, required: true, trim: true, maxlength: 1000 },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending", index: true },
}, { timestamps: true });
export default mongoose.models.Review || mongoose.model("Review", schema);
