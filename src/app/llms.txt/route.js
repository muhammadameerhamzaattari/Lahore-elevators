import { llmsResponse } from "@/lib/llmsRoute";
export const revalidate = 3600;
export const GET = () => llmsResponse(false);