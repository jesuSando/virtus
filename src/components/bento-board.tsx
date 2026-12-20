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
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { fitsAvailable } from "@/lib/scoring/score";
import type { CategoryView, ItemView } from "@/lib/items/types";
import { BentoCard, TIER_CLASS } from "./bento-card";
import { ItemDialog } from "./item-dialog";
import { Switch } from "@/components/ui/switch";

const noStrategy = () => null;
const selectClass = "h-9 rounded-md border border-input bg-background px-2 text-sm";

export function BentoBoard({
    items,
    categories,
}: {
    items: ItemView[];
    categories: CategoryView[];
}) {
    const [minutes, setMinutes] = useState("");
    const [onlyFit, setOnlyFit] = useState(false);
    const [categoryFilter, setCategoryFilter] = useState("");
    const [tagFilter, setTagFilter] = useState("");

    const n = Number(minutes);
    const available = Number.isFinite(n) && n > 0 ? n : null;

    const allTags = useMemo(() => [...new Set(items.flatMap((i) => i.tags))].sort(), [items]);

    // Si el filtro apunta a algo que ya no existe (categoría borrada, etiqueta sin uso), se ignora
    const activeCategory = categories.some((c) => c.id === categoryFilter) ? categoryFilter : "";
    const activeTag = allTags.includes(tagFilter) ? tagFilter : "";

    const matches = (i: ItemView) =>
        (!activeCategory || i.category?.id === activeCategory) &&
        (!activeTag || i.tags.includes(activeTag));

    // items llega ordenado por puntuación: el primero que cabe (y no está pausado) es la sugerencia
    const suggestedId = available
        ? (items.find((i) => i.status !== "paused" && matches(i) && fitsAvailable(i, available))?.id ??
            null)
        : null;

    const hasFilters = !!(minutes || activeCategory || activeTag);

    return (
        <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3 text-sm">
                {/* Columna izquierda */}
                <div className="flex flex-col justify-center gap-2">
                    <div className="flex items-center gap-2">
                        <label htmlFor="minutes" className="text-muted-foreground">
                            Tengo
                        </label>
                        <Input
                            id="minutes"
                            type="number"
                            min={1}
                            placeholder="min"
                            value={minutes}
                            onChange={(e) => setMinutes(e.target.value)}
                            className="w-24"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Switch
                            id="onlyFit"
                            checked={onlyFit}
                            disabled={!available}
                            onCheckedChange={setOnlyFit}
                        />
                        <label htmlFor="onlyFit" className="text-muted-foreground cursor-pointer">
                            Ocultar lo que no cabe
                        </label>
                    </div>
                </div>

                {/* Columna derecha */}
                <div className="flex flex-col justify-center gap-2">
                    {categories.length > 0 && (
                        <select
                            value={activeCategory}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className={selectClass}
                            aria-label="Filtrar por categoría"
                        >
                            <option value="">Todas las categorías</option>
                            {categories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    )}

                    {allTags.length > 0 && (
                        <select
                            value={activeTag}
                            onChange={(e) => setTagFilter(e.target.value)}
                            className={selectClass}
                            aria-label="Filtrar por etiqueta"
                        >
                            <option value="">Todas las etiquetas</option>
                            {allTags.map((t) => (
                                <option key={t} value={t}>#{t}</option>
                            ))}
                        </select>
                    )}
                </div>


                <Button
                    size="lg"
                    variant="default"
                    disabled={!hasFilters}
                    onClick={() => {
                        setMinutes("");
                        setCategoryFilter("");
                        setTagFilter("");
                    }}
                >
                    Limpiar
                </Button>

            </div>

            <Board
                key={items.map((i) => i.id).join(",")}
                items={items}
                categories={categories}
                available={available}
                onlyFit={onlyFit}
                matches={matches}
                suggestedId={suggestedId}
            />
        </div >
    );
}

function Board({
    items,
    categories,
    available,
    onlyFit,
    matches,
    suggestedId,
}: {
    items: ItemView[];
    categories: CategoryView[];
    available: number | null;
    onlyFit: boolean;
    matches: (i: ItemView) => boolean;
    suggestedId: string | null;
}) {
    const [order, setOrder] = useState(() => items.map((i) => i.id));
    const [activeId, setActiveId] = useState<string | null>(null);
    const [openId, setOpenId] = useState<string | null>(null);

    const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
    const ordered = order.map((id) => byId.get(id)).filter((i): i is ItemView => !!i);
    const isManual = order.some((id, idx) => id !== items[idx]?.id);

    const visible = ordered
        .filter(matches)
        .filter((i) => !(available && onlyFit) || fitsAvailable(i, available));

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
                <span>
                    {visible.length} en el tablero
                    {available && onlyFit && ` · caben en ${available} min`}
                </span>
                {isManual && (
                    <Button size="sm" variant="ghost" onClick={() => setOrder(items.map((i) => i.id))}>
                        Reordenar por prioridad
                    </Button>
                )}
            </div>

            {visible.length === 0 && (
                <p className="text-muted-foreground">
                    Nada coincide con los filtros actuales. Prueba a limpiarlos.
                </p>
            )}

            <DndContext
                id="bento-board"
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={(e) => setActiveId(String(e.active.id))}
                onDragEnd={onDragEnd}
                onDragCancel={() => setActiveId(null)}
            >
                <SortableContext items={visible.map((i) => i.id)} strategy={noStrategy}>
                    <div className="grid auto-rows-[9rem] grid-flow-dense grid-cols-2 gap-3 lg:grid-cols-4">
                        {visible.map((item) => (
                            <SortableCard
                                key={item.id}
                                item={item}
                                dimmed={!!available && !fitsAvailable(item, available)}
                                suggested={item.id === suggestedId}
                                onOpen={() => setOpenId(item.id)}
                            />
                        ))}
                    </div>
                </SortableContext>

                <DragOverlay>{activeItem ? <BentoCard item={activeItem} overlay /> : null}</DragOverlay>
            </DndContext>

            <ItemDialog
                item={openId ? (byId.get(openId) ?? null) : null}
                categories={categories}
                onClose={() => setOpenId(null)}
            />
        </div>
    );
}

function SortableCard({
    item,
    dimmed,
    suggested,
    onOpen,
}: {
    item: ItemView;
    dimmed: boolean;
    suggested: boolean;
    onOpen: () => void;
}) {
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
                dimmed && "opacity-40",
                isDragging && "opacity-30",
                isOver && !isDragging && "ring-2 ring-primary",
            )}
        >
            <BentoCard item={item} suggested={suggested} />
        </div>
    );
}