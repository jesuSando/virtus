import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";
import { parseWeights } from "@/lib/scoring/weights";
import { rankItems, timeFlags } from "@/lib/scoring/score";
import { cache } from "react";

export const getRankedItems = cache(async () => {
    const userId = await requireUserId();
    const [user, items] = await Promise.all([
        db.user.findUnique({ where: { id: userId }, select: { weights: true } }),
        db.item.findMany({
            where: { userId },
            include: {
                subtasks: { orderBy: { position: "asc" } },
                category: true,
                tags: { select: { name: true } },
            },
        }),
    ]);

    const weights = parseWeights(user?.weights);
    return rankItems(items, weights).map((i) => ({ ...i, ...timeFlags(i) }));
});

export async function getCategories() {
    const userId = await requireUserId();
    const rows = await db.category.findMany({ where: { userId }, orderBy: { name: "asc" } });
    return rows.map((c) => ({ id: c.id, name: c.name, color: c.color }));
}

const DAY = 86_400_000;

/** Pausados, o ideas/pendientes/activos que llevan `days` días sin tocarse. */
export async function getForgotten(days = 30) {
    const userId = await requireUserId();
    const now = Date.now();
    const cutoff = new Date(now - days * DAY);

    const rows = await db.item.findMany({
        where: {
            userId,
            OR: [
                { status: "paused" },
                { status: { in: ["idea", "pending", "active"] }, updatedAt: { lt: cutoff } },
            ],
        },
        orderBy: { updatedAt: "asc" },
        select: { id: true, title: true, kind: true, status: true, progress: true, updatedAt: true },
    });

    return rows.map((r) => ({
        id: r.id,
        title: r.title,
        kind: r.kind,
        status: r.status,
        progress: r.progress,
        idleDays: Math.floor((now - r.updatedAt.getTime()) / DAY),
    }));
}

function startOfWeek(d: Date) {
    const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7)); // lunes
    return x;
}

export async function getStats() {
    const userId = await requireUserId();
    const now = new Date();
    const WEEKS = 8;
    const since = new Date(startOfWeek(now).getTime() - (WEEKS - 1) * 7 * DAY);

    const [byStatus, created, completed, allCompleted, converted, subTotal, subDone, activity30] =
        await Promise.all([
            db.item.groupBy({ by: ["status"], where: { userId }, _count: { _all: true } }),
            db.item.findMany({ where: { userId, createdAt: { gte: since } }, select: { createdAt: true } }),
            db.item.findMany({ where: { userId, completedAt: { gte: since } }, select: { completedAt: true } }),
            db.item.findMany({
                where: { userId, completedAt: { not: null } },
                select: { createdAt: true, completedAt: true },
            }),
            db.itemEvent.count({ where: { type: "converted", item: { userId } } }),
            db.subtask.count({ where: { item: { userId } } }),
            db.subtask.count({ where: { item: { userId }, done: true } }),
            db.itemEvent.count({
                where: { item: { userId }, createdAt: { gte: new Date(now.getTime() - 30 * DAY) } },
            }),
        ]);

    const weeks = Array.from({ length: WEEKS }, (_, i) => ({
        start: new Date(since.getTime() + i * 7 * DAY).toISOString().slice(0, 10),
        created: 0,
        completed: 0,
    }));
    const bucket = (d: Date) => Math.floor((startOfWeek(d).getTime() - since.getTime()) / (7 * DAY));

    for (const c of created) {
        const b = bucket(c.createdAt);
        if (weeks[b]) weeks[b].created++;
    }
    for (const c of completed) {
        const b = bucket(c.completedAt!);
        if (weeks[b]) weeks[b].completed++;
    }

    const avgDaysToComplete = allCompleted.length
        ? Math.round(
            (allCompleted.reduce((s, i) => s + (i.completedAt!.getTime() - i.createdAt.getTime()), 0) /
                allCompleted.length /
                DAY) *
            10,
        ) / 10
        : null;

    return {
        byStatus: Object.fromEntries(byStatus.map((s) => [s.status, s._count._all])) as Record<string, number>,
        total: byStatus.reduce((s, r) => s + r._count._all, 0),
        weeks,
        avgDaysToComplete,
        converted,
        subtasks: { total: subTotal, done: subDone },
        activity30,
    };
}