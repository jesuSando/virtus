"use client";

import { useTransition } from "react";
import { touchItem, updateItem } from "@/app/actions/items";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { STATUS_LABELS } from "@/lib/items/types";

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
        <li className={`flex flex-wrap items-center gap-2 rounded-lg border p-3 ${pending ? "opacity-60" : ""}`}>
            <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{item.title}</span>
                <span className="text-xs text-muted-foreground">
                    sin tocar hace {item.idleDays} {item.idleDays === 1 ? "día" : "días"}
                    {item.kind === "project" && ` · ${item.progress}% completado`}
                </span>
            </span>

            <Badge variant="outline">{STATUS_LABELS[item.status] ?? item.status}</Badge>

            {item.status !== "active" && (
                <Button size="sm" onClick={() => start(() => void updateItem(item.id, { status: "active" }))}>
                    Reactivar
                </Button>
            )}
            {item.status !== "paused" && (
                <Button size="sm" variant="outline" onClick={() => start(() => void touchItem(item.id))}>
                    Mantener
                </Button>
            )}
        </li>
    );
}