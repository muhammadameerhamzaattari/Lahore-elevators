import { notFound } from "next/navigation";
import ResourceForm from "@/components/admin/ResourceForm";
import { adminConfig } from "@/lib/adminConfig";
export default async function Page({ params }) {
  const { resource } = await params;
  if (!adminConfig[resource] || adminConfig[resource].single) notFound();
  return <ResourceForm resource={resource} />;
}
