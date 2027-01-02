import { notFound } from "next/navigation";
import ResourceList from "@/components/admin/ResourceList";
import { adminConfig } from "@/lib/adminConfig";
export default async function Page({ params }) {
  const { resource } = await params;
  if (!adminConfig[resource] || adminConfig[resource].single) notFound();
  return <ResourceList resource={resource} />;
}
