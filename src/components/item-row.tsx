"use client";

import { useTransition } from "react";
import { convertToProject, deleteItem, updateItem } from "@/app/actions/items";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { STATUS_LABELS, type ItemView } from "@/lib/items/types";

// export type ItemView = {
//     id: string;
//     title: string;
//     kind: string;
//     status: string;
//     score: number;
//     overBudget: boolean;
// };

// const STATUS_LABELS: Record<string, string> = {
//     idea: "Idea",
//     pending: "Pendiente",
//     active: "Activo",
//     paused: "Pausado",
//     completed: "Completado",
// };

export function ItemRow({ item }: { item: ItemView }) {
    const [pending, start] = useTransition();

    return (
        <li
            className={`flex flex-wrap items-center gap-2 rounded-lg border p-3 ${pending ? "opacity-60" : ""}`}
        >
            <Badge variant="secondary" className="tabular-nums">{item.score.toFixed(1)}</Badge>
            <span className="min-w-0 flex-1 truncate font-medium">{item.title}</span>

            {item.kind === "project" && <Badge>Proyecto</Badge>}
            {item.overBudget && (
                <Badge variant="outline" title="El tiempo estimado supera el máximo que quieres invertir">
                    ⏱ supera tu máximo
                </Badge>
            )}

            <select
                value={item.status}
                onChange={(e) => start(() => void updateItem(item.id, { status: e.target.value }))}
                className="h-8 rounded-md border border-input bg-background px-2 text-sm"
            >
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                ))}
            </select>

            {item.kind === "idea" && (
                <Button size="sm" variant="outline" onClick={() => start(() => void convertToProject(item.id))}>
                    → Proyecto
                </Button>
            )}
            <Button size="sm" variant="ghost" onClick={() => start(() => void deleteItem(item.id))}>
                Borrar
            </Button>
        </li>
    );
}