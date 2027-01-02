// Creates the first admin from .env.local (ADMIN_EMAIL / ADMIN_PASSWORD). Safe to run again: no duplicates.
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "../src/models/Admin.js";
dotenv.config({ path: ".env.local" });
const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) { console.error("Please fill MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in .env.local"); process.exit(1); }
if (ADMIN_PASSWORD.length < 8) { console.error("ADMIN_PASSWORD must have 8 or more characters"); process.exit(1); }
await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
const email = ADMIN_EMAIL.toLowerCase().trim();
if (await Admin.findOne({ email })) console.log("Admin already exists:", email);
else { await Admin.create({ name: ADMIN_NAME || "Admin", email, password: await bcrypt.hash(ADMIN_PASSWORD, 12) }); console.log("Admin created:", email); }
await mongoose.disconnect();
