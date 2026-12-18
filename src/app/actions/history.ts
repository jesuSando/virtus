"use server";

import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";

export async function getItemHistory(itemId: string) {
    const userId = await requireUserId();
    const events = await db.itemEvent.findMany({
        where: { itemId, item: { userId } },
        orderBy: { createdAt: "desc" },
        take: 50,
    });
    return events.map((e) => ({
        id: e.id,
        type: e.type,
        at: e.createdAt.toISOString(),
        payload: e.payload,
    }));
}