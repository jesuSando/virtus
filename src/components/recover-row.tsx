
"use client";

import { useTransition } from "react";
import { ArchiveRestore, Clock3, RotateCcw } from "lucide-react";

import { touchItem, updateItem } from "@/app/actions/items";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { STATUS_LABELS } from "@/lib/items/types";
import { cn } from "@/lib/utils";

export type RecoverItem = {
    id: string;
    title: string;
    kind: string;
    status: string;
    progress: number;
    idleDays: number;
};

export function RecoverRow({ item }: { item: RecoverItem }) {
    const [pending, start] = useTransition();

    return (
        <article
            className={cn(
                "group flex flex-wrap items-center gap-3 rounded-lg border bg-card p-3 transition-colors hover:bg-muted/30",
                pending && "opacity-60 pointer-events-none"
            )}
        >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted/70">
                {item.kind === "project" ? (
                    <ArchiveRestore className="size-4 text-muted-foreground" />
                ) : (
                    <RotateCcw className="size-4 text-muted-foreground" />
                )}
            </div>

            <div className="min-w-0 flex-1 space-y-1">
                <h3 className="truncate text-sm font-medium">
                    {item.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <Clock3 className="size-3" />
                        Hace {item.idleDays} {item.idleDays === 1 ? "día" : "días"}
                    </span>

                    {item.kind === "project" && (
                        <span>{item.progress}% completado</span>
                    )}
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <Select
                    value={item.status}
                    onValueChange={(value) =>
                        start(() =>
                            void updateItem(item.id, { status: value })
                        )
                    }
                >
                    <SelectTrigger className="h-8 w-[125px] text-xs">
                        <SelectValue>
                            {STATUS_LABELS[item.status] ?? item.status}
                        </SelectValue>
                    </SelectTrigger>

                    <SelectContent>
                        {Object.entries(STATUS_LABELS).map(([value, label]) => (
                            <SelectItem key={value} value={value}>
                                {label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {item.status !== "active" && (
                    <Button
                        size="sm"
                        className="h-8"
                        onClick={() =>
                            start(() =>
                                void updateItem(item.id, { status: "active" })
                            )
                        }
                    >
                        Reactivar
                    </Button>
                )}

                {item.status !== "paused" && (
                    <Button
                        size="sm"
                        variant="outline"
                        className="h-8"
                        onClick={() =>
                            start(() => void touchItem(item.id))
                        }
                    >
                        Mantener
                    </Button>
                )}
            </div>
        </article>
    );
}
