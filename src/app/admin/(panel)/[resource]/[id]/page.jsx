import { notFound } from "next/navigation";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { resources } from "@/lib/resourcesServer";
import ResourceForm from "@/components/admin/ResourceForm";
export default async function Page({ params }) {
  const { resource, id } = await params;
  const r = resources[resource];
  if (!r || !mongoose.isValidObjectId(id)) notFound();
  await connectDB();
  const doc = await r.Model.findById(id).lean();
  if (!doc) notFound();
  return <ResourceForm resource={resource} id={id} initial={JSON.parse(JSON.stringify(doc))} />;
}
