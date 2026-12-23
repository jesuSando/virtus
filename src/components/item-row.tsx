
"use client";

import { useTransition } from "react";
import {
    ArrowRight,
    Clock3,
    FolderKanban,
    Trash2,
} from "lucide-react";

import {
    convertToProject,
    deleteItem,
    updateItem,
} from "@/app/actions/items";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { STATUS_LABELS, type ItemView } from "@/lib/items/types";

export function ItemRow({ item }: { item: ItemView }) {
    const [pending, start] = useTransition();

    return (
        <li
            className={`flex flex-wrap items-center gap-2 rounded-lg border p-3 transition-opacity ${pending ? "opacity-60 pointer-events-none" : ""
                }`}
        >
            <Badge variant="secondary" className="tabular-nums">
                {item.score.toFixed(1)}
            </Badge>

            <span className="min-w-0 flex-1 truncate font-medium">
                {item.title}
            </span>

            {item.kind === "project" && (
                <Badge variant="outline" className="gap-1">
                    <FolderKanban className="size-3" />
                    Proyecto
                </Badge>
            )}

            {item.overBudget && (
                <Badge
                    variant="outline"
                    title="El tiempo estimado supera el máximo que quieres invertir"
                    className="gap-1 text-amber-600 border-amber-500/30"
                >
                    <Clock3 className="size-3" />
                    Supera tu máximo
                </Badge>
            )}

            <Select
                value={item.status}
                onValueChange={(value) =>
                    start(() => void updateItem(item.id, { status: value }))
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

            {item.kind === "idea" && (
                <Button
                    size="sm"
                    variant="outline"
                    className="h-8 gap-1.5"
                    onClick={() =>
                        start(() => void convertToProject(item.id))
                    }
                >
                    <ArrowRight className="size-3.5" />
                    Proyecto
                </Button>
            )}

            <Button
                size="icon"
                variant="ghost"
                className="size-8 text-muted-foreground hover:text-destructive"
                title="Borrar"
                aria-label="Borrar elemento"
                onClick={() => start(() => void deleteItem(item.id))}
            >
                <Trash2 className="size-4" />
            </Button>
        </li>
    );
}
