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
import { BoardToolbar } from "./board-toolbar";
import { ViewToggle, type BoardView } from "./view-toggle";
import { BoardList } from "./board-list";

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
    const [search, setSearch] = useState("");
    const [view, setView] = useState<BoardView>("bento");

    const n = Number(minutes);
    const available = Number.isFinite(n) && n > 0 ? n : null;

    const allTags = useMemo(() => [...new Set(items.flatMap((i) => i.tags))].sort(), [items]);

    // Si el filtro apunta a algo que ya no existe (categoría borrada, etiqueta sin uso), se ignora
    const activeCategory = categories.some((c) => c.id === categoryFilter) ? categoryFilter : "";
    const activeTag = allTags.includes(tagFilter) ? tagFilter : "";

    const matches = (i: ItemView) => {
        const query = search.toLowerCase().trim();

        return (
            (!query ||
                i.title.toLowerCase().includes(query) ||
                i.tags.some((tag) => tag.toLowerCase().includes(query))
            ) &&
            (!activeCategory || i.category?.id === activeCategory) &&
            (!activeTag || i.tags.includes(activeTag))
        );
    };

    // items llega ordenado por puntuación: el primero que cabe (y no está pausado) es la sugerencia
    const suggestedId = available
        ? (items.find((i) => i.status !== "paused" && matches(i) && fitsAvailable(i, available))?.id ??
            null)
        : null;

    const hasFilters = !!(minutes || activeCategory || activeTag);

    return (
        <div className="flex flex-col gap-6">

            <BoardToolbar
                search={search}
                setSearch={setSearch}
                minutes={minutes}
                setMinutes={setMinutes}
                onlyFit={onlyFit}
                setOnlyFit={setOnlyFit}
                activeCategory={activeCategory}
                setCategoryFilter={setCategoryFilter}
                activeTag={activeTag}
                setTagFilter={setTagFilter}
                categories={categories}
                allTags={allTags}
                available={available}
                view={view}
                setView={setView}
            />

            <Board
                key={items.map((i) => i.id).join(",")}
                items={items}
                categories={categories}
                available={available}
                onlyFit={onlyFit}
                matches={matches}
                suggestedId={suggestedId}
                view={view}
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
    view,
}: {
    items: ItemView[];
    categories: CategoryView[];
    available: number | null;
    onlyFit: boolean;
    matches: (i: ItemView) => boolean;
    suggestedId: string | null;
    view: BoardView;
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
            {isManual && (
                <div className="flex min-h-8 items-center justify-between text-sm text-muted-foreground">

                    <Button size="sm" variant="ghost" onClick={() => setOrder(items.map((i) => i.id))}>
                        Reordenar por prioridad
                    </Button>
                </div>
            )}

            {visible.length === 0 && (
                <p className="text-muted-foreground">
                    Nada coincide con los filtros actuales. Prueba a limpiarlos.
                </p>
            )}
            {view === "list" ? (
                <BoardList
                    items={visible}
                    available={available}
                    suggestedId={suggestedId}
                    onOpen={setOpenId}
                />
            ) : (
                <DndContext
                    id="bento-board"
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragStart={(e) => setActiveId(String(e.active.id))}
                    onDragEnd={onDragEnd}
                    onDragCancel={() => setActiveId(null)}
                >
                    <SortableContext items={visible.map((i) => i.id)} strategy={noStrategy}>
                        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                            {visible.map((item) => (
                                <div
                                    key={item.id}
                                    className="mb-4 break-inside-avoid"
                                >
                                    <SortableCard
                                        item={item}
                                        dimmed={!!available && !fitsAvailable(item, available)}
                                        suggested={item.id === suggestedId}
                                        onOpen={() => setOpenId(item.id)}
                                    />
                                </div>
                            ))}
                        </div>
                    </SortableContext>

                    <DragOverlay>{activeItem ? <BentoCard item={activeItem} overlay /> : null}</DragOverlay>
                </DndContext>
            )}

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