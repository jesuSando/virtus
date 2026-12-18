import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";
import { parseWeights } from "@/lib/scoring/weights";
import { rankItems, timeFlags } from "@/lib/scoring/score";

export async function getRankedItems() {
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
}

export async function getCategories() {
    const userId = await requireUserId();
    const rows = await db.category.findMany({ where: { userId }, orderBy: { name: "asc" } });
    return rows.map((c) => ({ id: c.id, name: c.name, color: c.color }));
}