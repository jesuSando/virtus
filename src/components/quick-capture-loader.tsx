import { connection } from "next/server";
import { getCategories } from "@/lib/items/queries";
import { QuickCapture } from "./quick-capture";

export async function QuickCaptureLoader() {
    await connection();
    return <QuickCapture categories={await getCategories()} />;
}