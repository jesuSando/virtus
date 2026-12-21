import type { getRankedItems } from "@/lib/items/queries";
import type { ItemView } from "@/lib/items/types";

export type Ranked = Awaited<ReturnType<typeof getRankedItems>>[number];

export function toView(i: Ranked, tier: ItemView["tier"] = "normal"): ItemView {
    return {
        id: i.id,
        title: i.title,
        description: i.description,
        kind: i.kind,
        status: i.status,
        score: i.score,
        overBudget: i.overBudget,
        tier,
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
    };
}