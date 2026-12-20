import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { STATUS_LABELS, type ItemView } from "@/lib/items/types";
import type { Tier } from "@/lib/scoring/score";

export const TIER_CLASS: Record<Tier, string> = {
    hero: "col-span-2 row-span-2",
    wide: "col-span-2",
    normal: "",
};

export function BentoCard({
    item,
    overlay = false,
    suggested = false,
}: {
    item: ItemView;
    overlay?: boolean;
    suggested?: boolean;
}) {
    const { tier } = item;
    const showProgress = item.kind === "project" || item.subtasks.length > 0;
    const categoryColor = item.category?.color ?? "#fcfcfc";
    return (
        <article
            style={{
                backgroundColor: categoryColor,
                borderColor: `color-mix(in srgb, ${categoryColor}, var(--border))`,
            }}
            className={cn(
                "flex h-full w-full select-none flex-col gap-3",
                "overflow-hidden rounded-xl border p-4",
                "text-card-foreground transition-all",
                overlay
                    ? "cursor-grabbing shadow-xl"
                    : "cursor-grab hover:-translate-y-0.5 hover:shadow-md",
            )}
        >
            <div className="flex items-start justify-between gap-2">
                <h3
                    className={cn(
                        "font-medium leading-snug",
                        tier === "hero" ? "line-clamp-3 text-xl" : "line-clamp-2",
                    )}
                >
                    {item.title}
                </h3>
                <Badge variant="secondary" className="shrink-0 tabular-nums">
                    {item.score.toFixed(0)}
                </Badge>
            </div>

            {tier !== "normal" && item.description && (
                <p
                    className={cn(
                        "text-sm text-muted-foreground",
                        tier === "hero" ? "line-clamp-5" : "line-clamp-2",
                    )}
                >
                    {item.description}
                </p>
            )}

            {tier === "hero" && item.subtasks.length > 0 && (
                <ul className="space-y-1 text-sm">
                    {item.subtasks.slice(0, 4).map((s) => (
                        <li key={s.id} className={cn("truncate", s.done && "text-muted-foreground line-through")}>
                            {s.done ? "✓" : "○"} {s.title}
                        </li>
                    ))}
                </ul>
            )}

            <div className="mt-auto space-y-2">
                {tier !== "normal" && item.tags.length > 0 && (
                    <p className="truncate text-xs text-muted-foreground">
                        {item.tags.map((t) => `#${t}`).join(" ")}
                    </p>
                )}
                <div className="flex flex-wrap gap-1">
                    {suggested && <Badge>★ Sugerido ahora</Badge>}
                    <Badge variant="outline">{STATUS_LABELS[item.status] ?? item.status}</Badge>
                    {item.category && (
                        <Badge variant="outline" className="gap-1">
                            <span
                                className="size-2 rounded-full"
                                style={{ backgroundColor: item.category.color }}
                            />
                            {item.category.name}
                        </Badge>
                    )}
                    {item.kind === "project" && <Badge>Proyecto</Badge>}
                    {item.overBudget && (
                        <Badge variant="outline" title="El tiempo estimado supera el máximo que quieres invertir">
                            ⏱
                        </Badge>
                    )}
                </div>
                {showProgress && (
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${item.progress}%` }} />
                    </div>
                )}
            </div>
        </article>
    );
}