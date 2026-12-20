
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { STATUS_LABELS, type ItemView } from "@/lib/items/types";
import type { Tier } from "@/lib/scoring/score";
import * as Icons from "lucide-react";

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

    const categoryColor = item.category?.color ?? "#fcfcfc";
    const showProgress = item.kind === "project" || item.subtasks.length > 0;

    const visibleSubtasks =
        tier === "hero" ? 3 : tier === "wide" ? 2 : 0;

    return (
        <article
            style={{
                backgroundColor: categoryColor,
                borderColor: "color-mix(in srgb, currentColor 20%, transparent)",
            }}
            className={cn(
                "flex h-full w-full select-none flex-col",
                "overflow-hidden rounded-xl border p-4",
                "text-card-foreground transition-all duration-200",
                overlay
                    ? "cursor-grabbing shadow-xl"
                    : "cursor-grab hover:-translate-y-0.5 hover:shadow-md",
            )}
        >
            <div className="flex items-start justify-between gap-3">
                <h3
                    className={cn(
                        "min-w-0 font-semibold leading-tight tracking-tight",
                        tier === "hero" ? "text-2xl line-clamp-2" : "text-base line-clamp-2",
                    )}
                >
                    {item.title}
                </h3>

                <div className="flex shrink-0 flex-col items-end gap-1">
                    {item.category && (
                        <span className="max-w-28 truncate text-xs font-medium">
                            {item.category.name}
                        </span>
                    )}
                    <span className="text-xs tabular-nums opacity-70">
                        Peso {item.score.toFixed(0)}
                    </span>
                </div>
            </div>

            {visibleSubtasks > 0 && item.subtasks.length > 0 && (
                <div className="mt-5 space-y-2">
                    {tier === "hero" && (
                        <span className="text-[10px] font-semibold uppercase tracking-widest opacity-60">
                            Tareas
                        </span>
                    )}

                    <ul className="space-y-2">
                        {item.subtasks.slice(0, visibleSubtasks).map((s) => (
                            <li
                                key={s.id}
                                className="flex min-w-0 items-center gap-2 text-sm"
                            >
                                <span className="shrink-0 text-xs">
                                    {s.done ? <Icons.CheckSquare className="size-3 opacity-50" /> : <Icons.Square className="size-3" />}
                                </span>
                                <span
                                    className={cn(
                                        "truncate",
                                        s.done && "line-through opacity-50",
                                    )}
                                >
                                    {s.title}
                                </span>
                            </li>
                        ))}
                    </ul>

                    {item.subtasks.length > visibleSubtasks && (
                        <span className="text-[10px] opacity-60">
                            +{item.subtasks.length - visibleSubtasks} tareas más
                        </span>
                    )}
                </div>
            )}


            {/* Footer */}
            <div className="mt-auto pt-4 space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                    {suggested && (
                        <Badge variant="outline" className="border-current/30 bg-black/10 text-[10px] flex items-center gap-1">
                            <Icons.Star className="size-3" /> Sugerido
                        </Badge>
                    )}

                    <Badge variant="outline" className="border-current/30 bg-transparent text-[10px]">
                        {STATUS_LABELS[item.status] ?? item.status}
                    </Badge>

                    {item.kind === "project" && (
                        <Badge variant="outline" className="border-current/30 bg-transparent text-[10px]">
                            Proyecto
                        </Badge>
                    )}

                    {item.overBudget && (
                        <Badge variant="outline" className="border-current/30 bg-black/10 text-[10px] flex items-center gap-1">
                            <Icons.Clock className="size-3" /> Sobre presupuesto
                        </Badge>
                    )}

                </div>

                {showProgress && (
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                            <span className="font-medium">Progreso</span>
                            <span className="tabular-nums opacity-70">
                                {item.progress}%
                            </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-black/20">
                            <div
                                className="h-full rounded-full bg-black/80 transition-all duration-300"
                                style={{
                                    width: `${Math.min(100, Math.max(0, item.progress))}%`,
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </article>
    );
}
