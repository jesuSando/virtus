"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";

type Result = { ok: true } | { ok: false; error: string };

const categorySchema = z.object({
    name: z.string().trim().min(1, "El nombre es obligatorio").max(40),
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Color inválido").default("#888888"),
});

export async function createCategory(input: unknown): Promise<Result> {
    const userId = await requireUserId();
    const parsed = categorySchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos" };

    const exists = await db.category.findFirst({
        where: { userId, name: parsed.data.name },
        select: { id: true },
    });
    if (exists) return { ok: false, error: "Ya existe una categoría con ese nombre" };

    await db.category.create({ data: { ...parsed.data, userId } });

    revalidatePath("/");
    revalidatePath("/settings");
    return { ok: true };
}

export async function deleteCategory(id: string): Promise<Result> {
    const userId = await requireUserId();
    // Los ítems quedan sin categoría (onDelete: SetNull en el esquema)
    const res = await db.category.deleteMany({ where: { id, userId } });
    if (res.count === 0) return { ok: false, error: "No encontrada" };

    revalidatePath("/");
    revalidatePath("/settings");
    return { ok: true };
}