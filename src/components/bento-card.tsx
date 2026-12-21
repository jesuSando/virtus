
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { STATUS_LABELS, type ItemView } from "@/lib/items/types";
import type { Tier } from "@/lib/scoring/score";
import * as Icons from "lucide-react";

export const TIER_CLASS: Record<Tier, string> = {
    hero: "sm:col-span-2 row-span-2",
    wide: "sm:col-span-2",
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

    const categoryColor = item.category?.color ?? "#EAEAEA";
    const showProgress =
        item.kind === "project" || item.subtasks.length > 0;

    const visibleSubtasks =
        tier === "hero" ? 3 : tier === "wide" ? 2 : 0;

    const description = item.description?.trim();

    const completedTasks = item.subtasks.filter(
        (task) => task.done
    ).length;

    return (
        <article
            style={{
                backgroundColor: `color-mix(in srgb, ${categoryColor} 88%, white)`,
                borderColor: `color-mix(in srgb, ${categoryColor} 65%, #777 35%)`,
            }}
            className={cn(
                "group relative flex h-full w-full flex-col",
                "overflow-hidden rounded-xl border p-4",
                "text-card-foreground transition-all duration-200",
                overlay
                    ? "cursor-grabbing shadow-xl"
                    : "cursor-grab hover:-translate-y-1 hover:shadow-lg",
            )}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">

                <div className="flex min-w-0 items-center gap-2">
                    {item.category && (
                        <>
                            <span
                                className="size-2 shrink-0 rounded-full ring-2 ring-black/10"
                                style={{
                                    backgroundColor: item.category.color,
                                }}
                            />

                            <span className="truncate text-xs font-medium opacity-70">
                                {item.category.name}
                            </span>
                        </>
                    )}

                    {!item.category && (
                        <span className="text-xs font-medium opacity-50">
                            Sin categoría
                        </span>
                    )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5 rounded-md bg-white/35 px-2 py-1 text-xs">
                    <Icons.BarChart3 className="size-3 opacity-60" />
                    <span className="font-semibold tabular-nums">
                        {item.score.toFixed(0)}
                    </span>
                </div>
            </div>

            {/* Title */}
            <div className="mt-3 space-y-1">
                <h3
                    className={cn(
                        "font-semibold leading-tight tracking-tight",
                        tier === "hero"
                            ? "text-2xl line-clamp-2"
                            : "text-base line-clamp-2",
                    )}
                >
                    {item.title}
                </h3>

                {description && item.subtasks.length === 0 && (
                    <p className="text-xs leading-relaxed opacity-65 line-clamp-2">
                        {description}
                    </p>
                )}
            </div>

            {/* Subtasks */}
            {visibleSubtasks > 0 && item.subtasks.length > 0 && (
                <div className="mt-5 space-y-2">

                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-widest opacity-50">
                            Tareas
                        </span>

                        <span className="text-[10px] tabular-nums opacity-60">
                            {completedTasks}/{item.subtasks.length}
                        </span>
                    </div>

                    <ul className="space-y-2">
                        {item.subtasks
                            .slice(0, visibleSubtasks)
                            .map((task) => (
                                <li
                                    key={task.id}
                                    className="flex min-w-0 items-center gap-2"
                                >
                                    {task.done ? (
                                        <Icons.CircleCheck
                                            className="size-3.5 shrink-0 opacity-50"
                                        />
                                    ) : (
                                        <Icons.Circle
                                            className="size-3.5 shrink-0 opacity-70"
                                        />
                                    )}

                                    <span
                                        className={cn(
                                            "truncate text-sm",
                                            task.done && "line-through opacity-50",
                                        )}
                                    >
                                        {task.title}
                                    </span>
                                </li>
                            ))}
                    </ul>

                    {item.subtasks.length > visibleSubtasks && (
                        <span className="text-[10px] opacity-55">
                            +{item.subtasks.length - visibleSubtasks} tareas más
                        </span>
                    )}
                </div>
            )}

            {/* Footer */}
            <div className="mt-auto space-y-3 pt-4">

                <div className="flex flex-wrap items-center gap-1.5">

                    {suggested && (
                        <Badge
                            variant="outline"
                            className="h-5 gap-1 border-current/20 bg-white/40 px-1.5 text-[10px] font-medium"
                        >
                            <Icons.Sparkles className="size-3" />
                            Sugerido
                        </Badge>
                    )}

                    <Badge
                        variant="outline"
                        className="h-5 border-current/20 bg-white/25 px-1.5 text-[10px] font-normal"
                    >
                        {STATUS_LABELS[item.status] ?? item.status}
                    </Badge>

                    {item.kind === "project" && (
                        <Badge
                            variant="outline"
                            className="h-5 border-current/20 bg-white/25 px-1.5 text-[10px] font-normal"
                        >
                            Proyecto
                        </Badge>
                    )}

                    {item.overBudget && (
                        <Badge
                            variant="outline"
                            className="h-5 gap-1 border-current/20 bg-white/40 px-1.5 text-[10px]"
                        >
                            <Icons.Clock className="size-3" />
                            Sobre presupuesto
                        </Badge>
                    )}
                </div>

                {/* Progress */}
                {showProgress && (
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                            <span className="font-medium opacity-75">
                                Progreso
                            </span>

                            <span className="tabular-nums opacity-65">
                                {item.progress}%
                            </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-black/10">
                            <div
                                className="h-full rounded-full bg-black/75 transition-all duration-500"
                                style={{
                                    width: `${Math.min(
                                        100,
                                        Math.max(0, item.progress)
                                    )}%`,
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </article>
    );
}
