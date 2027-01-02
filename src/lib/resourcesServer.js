import Project from "@/models/Project";
import Service from "@/models/Service";
import ElevatorSolution from "@/models/ElevatorSolution";
import MaintenancePlan from "@/models/MaintenancePlan";
import { projectSchema, serviceSchema, elevatorSchema, planSchema } from "./validation";
// One generic admin API for these 4 resources: /api/projects, /api/services, /api/elevators, /api/maintenance
export const resources = {
  projects: { Model: Project, schema: projectSchema, slugFrom: "title", images: (d) => [d.image, ...(d.gallery || [])], sort: { createdAt: -1 } },
  services: { Model: Service, schema: serviceSchema, slugFrom: "title", images: (d) => [d.image], sort: { order: 1, createdAt: 1 } },
  elevators: { Model: ElevatorSolution, schema: elevatorSchema, slugFrom: "title", images: (d) => [d.image], sort: { order: 1, createdAt: 1 } },
  maintenance: { Model: MaintenancePlan, schema: planSchema, slugFrom: null, images: () => [], sort: { order: 1, createdAt: 1 } },
};
