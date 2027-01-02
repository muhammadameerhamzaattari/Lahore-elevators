import mongoose from "mongoose";
export const MESSAGE_STATUS = ["new", "read", "in-progress", "completed", "archived"];
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 }, phone: { type: String, required: true, trim: true, maxlength: 25 },
  email: { type: String, default: "", trim: true, lowercase: true, maxlength: 120 },
  city: { type: String, default: "", maxlength: 60 }, buildingType: { type: String, default: "", maxlength: 60 },
  service: { type: String, default: "", maxlength: 120 }, elevatorType: { type: String, default: "", maxlength: 80 },
  message: { type: String, required: true, trim: true, maxlength: 2000 },
  status: { type: String, enum: MESSAGE_STATUS, default: "new", index: true },
}, { timestamps: true });
export default mongoose.models.ContactMessage || mongoose.model("ContactMessage", schema);
