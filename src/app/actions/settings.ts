"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";
import { weightsSchema } from "@/lib/scoring/weights";

export async function saveWeights(input: unknown) {
    const userId = await requireUserId();
    const parsed = weightsSchema.safeParse(input);
    if (!parsed.success) return { ok: false as const, error: "Valores inválidos" };

    await db.user.update({
        where: { id: userId },
        data: { weights: JSON.stringify(parsed.data) },
    });

    revalidatePath("/");
    return { ok: true as const };
}