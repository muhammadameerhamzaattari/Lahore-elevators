import { connectDB } from "@/lib/db";
import WebsiteSetting from "@/models/WebsiteSetting";
import ResourceForm from "@/components/admin/ResourceForm";
import { defaults } from "@/lib/settings";
export default async function Page() {
  await connectDB();
  const s = await WebsiteSetting.findOne({ key: "main" }).lean();
  return <ResourceForm resource="settings" initial={{ ...defaults, ...JSON.parse(JSON.stringify(s || {})) }} />;
}
