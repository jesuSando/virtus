"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";
import { createItemSchema, updateItemSchema } from "@/lib/items/schemas";

type Result = { ok: true; id?: string } | { ok: false; error: string };

const fail = (error: string): Result => ({ ok: false, error });
const firstError = (e: z.ZodError) => e.issues[0]?.message ?? "Datos inválidos";

export async function createItem(input: unknown): Promise<Result> {
    const userId = await requireUserId();
    const parsed = createItemSchema.safeParse(input);
    if (!parsed.success) return fail(firstError(parsed.error));

    const { description, tags, categoryId, ...rest } = parsed.data;
    if (categoryId && !(await ownsCategory(userId, categoryId))) return fail("Categoría no válida");

    const item = await db.item.create({
        data: {
            ...rest,
            description: description || null,
            categoryId: categoryId ?? null,
            status: rest.status ?? (rest.kind === "project" ? "pending" : undefined),
            userId,
            tags: tags?.length ? { connectOrCreate: tagOps(userId, tags) } : undefined,
            events: { create: { type: "created" } },
        },
    });

    revalidatePath("/");
    return { ok: true, id: item.id };
}

export async function updateItem(id: string, input: unknown): Promise<Result> {
    const userId = await requireUserId();
    const parsed = updateItemSchema.safeParse(input);
    if (!parsed.success) return fail(firstError(parsed.error));

    const existing = await db.item.findFirst({ where: { id, userId }, select: { id: true } });
    if (!existing) return fail("No encontrado");

    const { description, tags, categoryId, ...rest } = parsed.data;
    if (categoryId && !(await ownsCategory(userId, categoryId))) return fail("Categoría no válida");

    await db.item.update({
        where: { id },
        data: {
            ...rest,
            ...(description !== undefined && { description: description || null }),
            ...(categoryId !== undefined && { categoryId }),
            ...(rest.status && {
                completedAt: rest.status === "completed" ? new Date() : null,
                ...(rest.status === "completed" && { progress: 100 }),
            }),
            ...(tags !== undefined && { tags: { set: [] } }), // se vuelven a conectar abajo
        },
    });

    if (tags?.length) {
        await db.item.update({
            where: { id },
            data: { tags: { connectOrCreate: tagOps(userId, tags) } },
        });
    }
    if (tags !== undefined) {
        // limpia etiquetas que se quedaron sin ítems
        await db.tag.deleteMany({ where: { userId, items: { none: {} } } });
    }

    await db.itemEvent.create({
        data: {
            itemId: id,
            type: rest.status ? "status_changed" : "updated",
            payload: JSON.stringify(parsed.data),
        },
    });

    revalidatePath("/");
    return { ok: true };
}

export async function convertToProject(id: string): Promise<Result> {
    const userId = await requireUserId();
    const item = await db.item.findFirst({ where: { id, userId } });
    if (!item) return fail("No encontrado");

    await db.item.update({
        where: { id },
        data: {
            kind: "project",
            status: item.status === "idea" ? "pending" : item.status,
            events: { create: { type: "converted" } },
        },
    });

    revalidatePath("/");
    return { ok: true };
}

export async function deleteItem(id: string): Promise<Result> {
    const userId = await requireUserId();
    const res = await db.item.deleteMany({ where: { id, userId } });
    if (res.count === 0) return fail("No encontrado");
    await db.tag.deleteMany({ where: { userId, items: { none: {} } } });
    revalidatePath("/");
    return { ok: true };
}

// ---------- Subtareas ----------

async function recalcProgress(itemId: string) {
    const [total, done] = await Promise.all([
        db.subtask.count({ where: { itemId } }),
        db.subtask.count({ where: { itemId, done: true } }),
    ]);
    if (total > 0) {
        await db.item.update({
            where: { id: itemId },
            data: { progress: Math.round((done / total) * 100) },
        });
    }
}

export async function addSubtask(itemId: string, title: string): Promise<Result> {
    const userId = await requireUserId();
    const clean = title.trim();
    if (!clean) return fail("El título es obligatorio");

    const item = await db.item.findFirst({ where: { id: itemId, userId } });
    if (!item) return fail("No encontrado");

    const position = await db.subtask.count({ where: { itemId } });
    await db.subtask.create({ data: { itemId, title: clean.slice(0, 200), position } });
    await recalcProgress(itemId);

    revalidatePath("/");
    return { ok: true };
}

export async function toggleSubtask(subtaskId: string): Promise<Result> {
    const userId = await requireUserId();
    const sub = await db.subtask.findFirst({ where: { id: subtaskId, item: { userId } } });
    if (!sub) return fail("No encontrado");

    await db.subtask.update({ where: { id: subtaskId }, data: { done: !sub.done } });
    await recalcProgress(sub.itemId);

    revalidatePath("/");
    return { ok: true };
}

export async function deleteSubtask(subtaskId: string): Promise<Result> {
    const userId = await requireUserId();
    const sub = await db.subtask.findFirst({ where: { id: subtaskId, item: { userId } } });
    if (!sub) return fail("No encontrado");

    await db.subtask.delete({ where: { id: subtaskId } });
    await recalcProgress(sub.itemId);

    revalidatePath("/");
    return { ok: true };
}

async function ownsCategory(userId: string, id: string) {
    return !!(await db.category.findFirst({ where: { id, userId }, select: { id: true } }));
}

const tagOps = (userId: string, names: string[]) =>
    names.map((name) => ({
        where: { userId_name: { userId, name } },
        create: { userId, name },
    }));