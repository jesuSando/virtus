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

import { Checkbox } from "@/components/ui/checkbox";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { DurationPicker } from "@/components/custom/duration-picker";
import { DatePickerField } from "@/components/custom/date-picker-field";

type Opt = { value: string; label: string };

const labelOf = (opts: Opt[], fallback: string) => (value: string) =>
    opts.find((o) => o.value === value)?.label ?? fallback;

const STATUS_ITEMS: Opt[] = Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label }));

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

    const categoryItems: Opt[] = [
        { value: "none", label: "Sin categoría" },
        ...categories.map((c) => ({ value: c.id, label: c.name })),
    ];

    function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        const { status, categoryId, ...rest } = raw;

        const data = {
            ...rest,
            // "none" es solo un valor interno del Select; al backend le llega "" como antes
            categoryId: categoryId === "none" ? "" : categoryId,
            // Solo se envía el estado si cambió, para no registrar cambios falsos en el historial
            ...(status !== item.status && { status }),
        };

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
                        <Label>Categoría</Label>
                        <Select name="categoryId" defaultValue={item.category?.id ?? "none"}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Categoría">{labelOf(categoryItems, "Categoría")}</SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                {categoryItems.map((o) => (
                                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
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

                <div className="border-t" />

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="space-y-1">
                        <Label>Estado</Label>
                        <Select name="status" defaultValue={item.status}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Estado">{labelOf(STATUS_ITEMS, "Estado")}</SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                {STATUS_ITEMS.map((o) => (
                                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {SCALES.map((s) => (
                        <div key={s.name} className="space-y-1">
                            <Label>{s.label}</Label>
                            <Select name={s.name} defaultValue={String(item[s.name])}>
                                <SelectTrigger className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    ))}
                </div>

                <div className="border-t" />

                <div className="grid grid-cols-2 gap-3">
                    <DurationPicker
                        name="estimatedMinutes"
                        label="Tiempo estimado"
                        defaultValue={item.estimatedMinutes ?? undefined}
                    />
                    <DurationPicker
                        name="maxMinutes"
                        label="Máximo a invertir"
                        defaultValue={item.maxMinutes ?? undefined}
                    />
                    <div className="col-span-2">
                        <DatePickerField
                            name="dueDate"
                            label="Fecha límite"
                            defaultValue={item.dueDate ?? undefined}
                        />
                    </div>
                </div>
            </form>

            <section className="space-y-2">
                <h4 className="text-sm font-medium">
                    Subtareas{item.subtasks.length > 0 && ` · ${item.progress}%`}
                </h4>

                <ul className="space-y-1">
                    {item.subtasks.map((s) => (
                        <li key={s.id} className="flex items-center gap-2 rounded-md px-1 py-0.5 text-sm hover:bg-muted/50">
                            <Checkbox
                                id={`sub-${s.id}`}
                                checked={s.done}
                                onCheckedChange={() => start(() => void toggleSubtask(s.id))}
                            />
                            <label
                                htmlFor={`sub-${s.id}`}
                                className={`flex-1 cursor-pointer ${s.done ? "text-muted-foreground line-through" : ""}`}
                            >
                                {s.title}
                            </label>
                            <Button
                                size="sm"
                                variant="ghost"
                                aria-label="Eliminar subtarea"
                                onClick={() => start(() => void deleteSubtask(s.id))}
                            >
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