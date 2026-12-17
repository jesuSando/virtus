"use client";

import { useMemo, useState } from "react";
import {
    DndContext,
    DragOverlay,
    MouseSensor,
    TouchSensor,
    closestCenter,
    useSensor,
    useSensors,
    type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable } from "@dnd-kit/sortable";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ItemView } from "@/lib/items/types";
import { BentoCard, TIER_CLASS } from "./bento-card";
import { ItemDialog } from "./item-dialog";

// Sin desplazamiento en vivo: con tarjetas de tamaños distintos se descuadra.
const noStrategy = () => null;

export function BentoBoard({ items }: { items: ItemView[] }) {
    // Si cambia el ranking del servidor, se remonta y vuelve al orden por puntuación.
    return <Board key={items.map((i) => i.id).join(",")} items={items} />;
}

function Board({ items }: { items: ItemView[] }) {
    const [order, setOrder] = useState(() => items.map((i) => i.id));
    const [activeId, setActiveId] = useState<string | null>(null);
    const [openId, setOpenId] = useState<string | null>(null);

    const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
    const ordered = order.map((id) => byId.get(id)).filter((i): i is ItemView => !!i);
    const isManual = order.some((id, idx) => id !== items[idx]?.id);

    const sensors = useSensors(
        useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
        useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    );

    function onDragEnd({ active, over }: DragEndEvent) {
        setActiveId(null);
        if (!over || active.id === over.id) return;
        setOrder((prev) =>
            arrayMove(prev, prev.indexOf(String(active.id)), prev.indexOf(String(over.id))),
        );
    }

    const activeItem = activeId ? byId.get(activeId) : undefined;

    return (
        <div className="space-y-3">
            <div className="flex min-h-8 items-center justify-between text-sm text-muted-foreground">
                <span>{items.length} en el tablero</span>
                {isManual && (
                    <Button size="sm" variant="ghost" onClick={() => setOrder(items.map((i) => i.id))}>
                        Reordenar por prioridad
                    </Button>
                )}
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={(e) => setActiveId(String(e.active.id))}
                onDragEnd={onDragEnd}
                onDragCancel={() => setActiveId(null)}
            >
                <SortableContext items={order} strategy={noStrategy}>
                    <div className="grid auto-rows-[9rem] grid-flow-dense grid-cols-2 gap-3 lg:grid-cols-4">
                        {ordered.map((item) => (
                            <SortableCard key={item.id} item={item} onOpen={() => setOpenId(item.id)} />
                        ))}
                    </div>
                </SortableContext>

                <DragOverlay>{activeItem ? <BentoCard item={activeItem} overlay /> : null}</DragOverlay>
            </DndContext>

            <ItemDialog item={openId ? (byId.get(openId) ?? null) : null} onClose={() => setOpenId(null)} />
        </div>
    );
}

function SortableCard({ item, onOpen }: { item: ItemView; onOpen: () => void }) {
    const { setNodeRef, attributes, listeners, isDragging, isOver } = useSortable({ id: item.id });

    return (
        <div
            ref={setNodeRef}
            {...attributes}
            {...listeners}
            onClick={onOpen}
            className={cn(
                "rounded-xl outline-none",
                TIER_CLASS[item.tier],
                isDragging && "opacity-30",
                isOver && !isDragging && "ring-2 ring-primary",
            )}
        >
            <BentoCard item={item} />
        </div>
    );
}