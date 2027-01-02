// Optional: copies the demo services, elevators, projects, maintenance plans into your database (only for empty collections).
import dotenv from "dotenv";
import mongoose from "mongoose";
import Project from "../src/models/Project.js";
import Service from "../src/models/Service.js";
import ElevatorSolution from "../src/models/ElevatorSolution.js";
import MaintenancePlan from "../src/models/MaintenancePlan.js";
import { services } from "../src/data/services.js";
import { elevators } from "../src/data/elevators.js";
import { projects } from "../src/data/projects.js";
import { plans } from "../src/data/plans.js";
dotenv.config({ path: ".env.local" });
if (!process.env.MONGODB_URI) { console.error("Please fill MONGODB_URI in .env.local"); process.exit(1); }
await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
async function add(Model, name, rows) {
  if (await Model.countDocuments()) return console.log(`${name}: already has data, skipped`);
  await Model.insertMany(rows); console.log(`${name}: ${rows.length} demo items added`);
}
await add(Service, "Services", services);
await add(ElevatorSolution, "Elevator solutions", elevators);
await add(Project, "Projects", projects.map(({ sample, gallery, ...p }) => ({ ...p, gallery: gallery.map((g) => g.src) })));
await add(MaintenancePlan, "Maintenance plans", plans);
await mongoose.disconnect();
