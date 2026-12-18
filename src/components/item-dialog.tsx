"use client";

import { useState, useTransition } from "react";
import {
    addSubtask,
    convertToProject,
    deleteItem,
    deleteSubtask,
    toggleSubtask,
    updateItem,
} from "@/app/actions/items";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { STATUS_LABELS, type CategoryView, type ItemView } from "@/lib/items/types";
import { HistorySection } from "./history-section";

const SCALES = [
    { name: "importance", label: "Importancia" },
    { name: "interest", label: "Interés" },
    { name: "difficulty", label: "Dificultad" },
    { name: "value", label: "Valor esperado" },
    { name: "urgency", label: "Urgencia" },
] as const;

const selectClass = "h-9 w-full rounded-md border border-input bg-background px-2 text-sm";

export function ItemDialog({
    item,
    categories,
    onClose,
}: {
    item: ItemView | null;
    categories: CategoryView[];
    onClose: () => void;
}) {
    return (
        <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle>{item?.title ?? "Detalle"}</DialogTitle>
                    <DialogDescription className="sr-only">Editar detalle y subtareas</DialogDescription>
                </DialogHeader>
                {item && <ItemForm key={item.id} item={item} categories={categories} onClose={onClose} />}
            </DialogContent>
        </Dialog>
    );
}

function ItemForm({
    item,
    categories,
    onClose,
}: {
    item: ItemView;
    categories: CategoryView[];
    onClose: () => void;
}) {
    const [error, setError] = useState<string | null>(null);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [newSub, setNewSub] = useState("");
    const [pending, start] = useTransition();

    function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        const { status, ...rest } = raw;
        // Solo se envía el estado si cambió, para no registrar cambios falsos en el historial
        const data = status !== item.status ? { ...rest, status } : rest;

        start(async () => {
            const res = await updateItem(item.id, data);
            if (res.ok) onClose();
            else setError(res.error);
        });
    }

    function addSub() {
        const title = newSub.trim();
        if (!title) return;
        start(async () => {
            const res = await addSubtask(item.id, title);
            if (res.ok) setNewSub("");
            else setError(res.error);
        });
    }

    return (
        <div className={`space-y-5 ${pending ? "opacity-70" : ""}`}>
            <form id="item-form" onSubmit={onSubmit} className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor="title">Título</Label>
                    <Input id="title" name="title" defaultValue={item.title} required maxLength={200} />
                </div>

                <div className="space-y-1">
                    <Label htmlFor="description">Descripción</Label>
                    <Textarea id="description" name="description" defaultValue={item.description ?? ""} />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                        <Label htmlFor="categoryId">Categoría</Label>
                        <select
                            id="categoryId"
                            name="categoryId"
                            defaultValue={item.category?.id ?? ""}
                            className={selectClass}
                        >
                            <option value="">Sin categoría</option>
                            {categories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="tags">Etiquetas</Label>
                        <Input
                            id="tags"
                            name="tags"
                            defaultValue={item.tags.join(", ")}
                            placeholder="separadas por coma"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="space-y-1">
                        <Label htmlFor="status">Estado</Label>
                        <select id="status" name="status" defaultValue={item.status} className={selectClass}>
                            {Object.entries(STATUS_LABELS).map(([value, label]) => (
                                <option key={value} value={value}>{label}</option>
                            ))}
                        </select>
                    </div>

                    {SCALES.map((s) => (
                        <div key={s.name} className="space-y-1">
                            <Label htmlFor={s.name}>{s.label} (1-5)</Label>
                            <select id={s.name} name={s.name} defaultValue={item[s.name]} className={selectClass}>
                                {[1, 2, 3, 4, 5].map((n) => (
                                    <option key={n} value={n}>{n}</option>
                                ))}
                            </select>
                        </div>
                    ))}

                    <div className="space-y-1">
                        <Label htmlFor="estimatedMinutes">Estimado (min)</Label>
                        <Input id="estimatedMinutes" name="estimatedMinutes" type="number" min={1}
                            defaultValue={item.estimatedMinutes ?? ""} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="maxMinutes">Máximo (min)</Label>
                        <Input id="maxMinutes" name="maxMinutes" type="number" min={1}
                            defaultValue={item.maxMinutes ?? ""} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="dueDate">Fecha límite</Label>
                        <Input id="dueDate" name="dueDate" type="date" defaultValue={item.dueDate ?? ""} />
                    </div>
                </div>
            </form>

            <section className="space-y-2">
                <h4 className="text-sm font-medium">
                    Subtareas{item.subtasks.length > 0 && ` · ${item.progress}%`}
                </h4>

                <ul className="space-y-1">
                    {item.subtasks.map((s) => (
                        <li key={s.id} className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                checked={s.done}
                                onChange={() => start(() => void toggleSubtask(s.id))}
                                className="size-4"
                            />
                            <span className={`flex-1 ${s.done ? "text-muted-foreground line-through" : ""}`}>
                                {s.title}
                            </span>
                            <Button size="sm" variant="ghost" onClick={() => start(() => void deleteSubtask(s.id))}>
                                ✕
                            </Button>
                        </li>
                    ))}
                </ul>

                <div className="flex gap-2">
                    <Input
                        value={newSub}
                        onChange={(e) => setNewSub(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                addSub();
                            }
                        }}
                        placeholder="Nueva subtarea"
                        maxLength={200}
                    />
                    <Button type="button" variant="outline" onClick={addSub}>Añadir</Button>
                </div>
            </section>
            <HistorySection itemId={item.id} />
            {error && <p className="text-sm text-destructive">{error}</p>}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
                <div className="flex gap-2">
                    {item.kind === "idea" && (
                        <Button type="button" variant="outline"
                            onClick={() => start(async () => { await convertToProject(item.id); onClose(); })}>
                            → Proyecto
                        </Button>
                    )}
                    <Button
                        type="button"
                        variant={confirmDelete ? "destructive" : "ghost"}
                        onClick={() => {
                            if (!confirmDelete) return setConfirmDelete(true);
                            start(async () => { await deleteItem(item.id); onClose(); });
                        }}
                    >
                        {confirmDelete ? "¿Seguro? Borrar" : "Borrar"}
                    </Button>
                </div>
                <Button type="submit" form="item-form" disabled={pending}>Guardar</Button>
            </div>
        </div>
    );
}