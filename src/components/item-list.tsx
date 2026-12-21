
import { connection } from "next/server";
import { getCategories, getRankedItems } from "@/lib/items/queries";
import { assignTiers } from "@/lib/scoring/score";
import type { ItemView } from "@/lib/items/types";
import { BentoBoard } from "./bento-board";
import { ItemRow } from "./item-row";

type Ranked = Awaited<ReturnType<typeof getRankedItems>>[number];

export async function ItemList() {
    await connection();

    const [ranked, categories] = await Promise.all([
        getRankedItems(),
        getCategories(),
    ]);

    const open = ranked.filter((i) => i.status !== "completed");

    const done = ranked
        .filter((i) => i.status === "completed")
        .sort(
            (a, b) =>
                (b.completedAt?.getTime() ?? 0) -
                (a.completedAt?.getTime() ?? 0)
        );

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
        dueDate: i.dueDate
            ? i.dueDate.toISOString().slice(0, 10)
            : null,
        progress: i.progress,
        subtasks: i.subtasks.map((s) => ({
            id: s.id,
            title: s.title,
            done: s.done,
        })),
        category: i.category
            ? {
                id: i.category.id,
                name: i.category.name,
                color: i.category.color,
            }
            : null,
        tags: i.tags.map((t) => t.name).sort(),
    });

    const stats = [
        {
            label: "En el tablero",
            value: open.length,
        },
        {
            label: "Completados",
            value: done.length,
        },
        {
            label: "Total de elementos",
            value: ranked.length,
        },
    ];

    return (
        <div className="space-y-8">

            {/* Overview */}
            <div className="grid grid-cols-3 border-y divide-x">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="flex flex-col gap-1 py-4 px-3 md:px-5"
                    >
                        <span className="text-2xl font-semibold tracking-tight tabular-nums">
                            {String(stat.value).padStart(2, "0")}
                        </span>

                        <span className="text-xs text-muted-foreground">
                            {stat.label}
                        </span>
                    </div>
                ))}
            </div>

            <section className="space-y-5">
                {open.length === 0 ? (
                    <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed gap-2 text-center">
                        <p className="font-medium text-sm">
                            Tu tablero está vacío.
                        </p>

                        <p className="text-sm text-muted-foreground">
                            Cuando quieras, anota una idea.
                        </p>
                    </div>
                ) : (
                    <BentoBoard
                        items={open.map(toView)}
                        categories={categories}
                    />
                )}
            </section>

            {done.length > 0 && (
                <details className="group border-t pt-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-sm">
                        <span className="font-medium">
                            Completados
                            <span className="ml-2 text-muted-foreground">
                                {done.length}
                            </span>
                        </span>

                        <span className="text-xs text-muted-foreground transition-transform group-open:rotate-180">
                            ↓
                        </span>
                    </summary>

                    <ul className="mt-4 space-y-2">
                        {done.map((i) => (
                            <ItemRow
                                key={i.id}
                                item={toView(i)}
                            />
                        ))}
                    </ul>
                </details>
            )}
        </div>
    );
}
