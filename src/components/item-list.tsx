import { connection } from "next/server";
import { getCategories, getRankedItems } from "@/lib/items/queries";
import { assignTiers } from "@/lib/scoring/score";
import type { ItemView } from "@/lib/items/types";
import { BentoBoard } from "./bento-board";
import { ItemRow } from "./item-row";

type Ranked = Awaited<ReturnType<typeof getRankedItems>>[number];

export async function ItemList() {
    await connection();
    const [ranked, categories] = await Promise.all([getRankedItems(), getCategories()]);

    const open = ranked.filter((i) => i.status !== "completed");
    const done = ranked
        .filter((i) => i.status === "completed")
        .sort((a, b) => (b.completedAt?.getTime() ?? 0) - (a.completedAt?.getTime() ?? 0));

    const tiers = assignTiers(open);

    const toView = (i: Ranked): ItemView => ({
        id: i.id,
        title: i.title,
        description: i.description,
        kind: i.kind,
        status: i.status,
        score: i.score,
        overBudget: i.overBudget,
        tier: tiers.get(i.id) ?? "normal",
        importance: i.importance,
        interest: i.interest,
        difficulty: i.difficulty,
        value: i.value,
        urgency: i.urgency,
        estimatedMinutes: i.estimatedMinutes,
        maxMinutes: i.maxMinutes,
        dueDate: i.dueDate ? i.dueDate.toISOString().slice(0, 10) : null,
        progress: i.progress,
        subtasks: i.subtasks.map((s) => ({ id: s.id, title: s.title, done: s.done })),
        category: i.category
            ? { id: i.category.id, name: i.category.name, color: i.category.color }
            : null,
        tags: i.tags.map((t) => t.name).sort(),
    });

    return (
        <div className="space-y-8">
            {open.length === 0 ? (
                <p className="text-muted-foreground">
                    Aún no hay nada en el tablero. Cuando quieras, anota una idea.
                </p>
            ) : (
                <BentoBoard items={open.map(toView)} categories={categories} />
            )}

            {done.length > 0 && (
                <details>
                    <summary className="cursor-pointer text-sm text-muted-foreground">
                        Completados ({done.length})
                    </summary>
                    <ul className="mt-3 space-y-2">
                        {done.map((i) => (
                            <ItemRow key={i.id} item={toView(i)} />
                        ))}
                    </ul>
                </details>
            )}
        </div>
    );
}