"use client";

import { CalendarDays, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { fitsAvailable } from "@/lib/scoring/score";
import { STATUS_LABELS, type ItemView } from "@/lib/items/types";

function formatMinutes(total: number) {
    const h = Math.floor(total / 60);
    const m = total % 60;
    return h && m ? `${h} h ${m} min` : h ? `${h} h` : `${m} min`;
}

function formatDate(value: string) {
    const [y, m, d] = value.slice(0, 10).split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("es-CL");
}

export function BoardList({
    items,
    available,
    suggestedId,
    onOpen,
}: {
    items: ItemView[];
    available: number | null;
    suggestedId: string | null;
    onOpen: (id: string) => void;
}) {
    return (
        <ul className="divide-y rounded-xl border">
            {items.map((item) => {
                const dimmed = !!available && !fitsAvailable(item, available);

                return (
                    <li key={item.id}>
                        <button
                            type="button"
                            onClick={() => onOpen(item.id)}
                            className={cn(
                                "flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted/50",
                                dimmed && "opacity-40",
                                item.id === suggestedId && "bg-primary/5",
                            )}
                        >
                            <span
                                className="size-3 shrink-0 rounded-full bg-muted"
                                style={item.category ? { backgroundColor: item.category.color } : undefined}
                                title={item.category?.name ?? "Sin categoría"}
                            />

                            <div className="min-w-0 flex-1">
                                <p className="truncate font-medium">{item.title}</p>
                                {item.tags.length > 0 && (
                                    <p className="truncate text-xs text-muted-foreground">
                                        {item.tags.join(" · ")}
                                    </p>
                                )}
                            </div>

                            {item.subtasks.length > 0 && (
                                <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">
                                    {item.progress}%
                                </span>
                            )}

                            {item.estimatedMinutes && (
                                <span className="hidden shrink-0 items-center gap-1 text-xs text-muted-foreground md:flex">
                                    <Clock size={12} />
                                    {formatMinutes(item.estimatedMinutes)}
                                </span>
                            )}

                            {item.dueDate && (
                                <span className="hidden shrink-0 items-center gap-1 text-xs text-muted-foreground md:flex">
                                    <CalendarDays size={12} />
                                    {formatDate(item.dueDate)}
                                </span>
                            )}

                            <span className="shrink-0 rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
                                {STATUS_LABELS[item.status as keyof typeof STATUS_LABELS] ?? item.status}
                            </span>
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}