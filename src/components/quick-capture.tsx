"use client";

import { useState, useTransition } from "react";
import { createItem } from "@/app/actions/items";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CategoryView } from "@/lib/items/types";

const SCALES = [
    { name: "importance", label: "Importancia", def: 3 },
    { name: "interest", label: "Interés", def: 3 },
    { name: "difficulty", label: "Dificultad", def: 3 },
    { name: "value", label: "Valor esperado", def: 3 },
    { name: "urgency", label: "Urgencia", def: 1 },
];

const selectClass =
    "h-9 w-full rounded-md border border-input bg-background px-2 text-sm";

export function QuickCapture({ categories }: { categories: CategoryView[] }) {
    const [error, setError] = useState<string | null>(null);
    const [pending, start] = useTransition();

    function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const entries = Object.entries(Object.fromEntries(new FormData(form))).filter(
            ([, v]) => v !== "",
        );

        start(async () => {
            const res = await createItem(Object.fromEntries(entries));
            if (res.ok) {
                form.reset();
                setError(null);
            } else {
                setError(res.error);
            }
        });
    }

    return (
        <form onSubmit={onSubmit} className="space-y-3 rounded-xl border p-4">
            <div className="flex gap-2">
                <Input name="title" placeholder="¿Qué se te ocurrió?" required maxLength={200} />
                <Button type="submit" disabled={pending}>
                    {pending ? "Guardando…" : "Guardar"}
                </Button>
            </div>

            <details className="text-sm">
                <summary className="cursor-pointer text-muted-foreground">Más detalles</summary>
                <div className="mt-3 space-y-3">
                    <Textarea name="description" placeholder="Descripción (opcional)" />

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <div className="space-y-1">
                            <Label htmlFor="kind">Tipo</Label>
                            <select id="kind" name="kind" defaultValue="idea" className={selectClass}>
                                <option value="idea">Idea</option>
                                <option value="project">Proyecto</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="categoryId">Categoría</Label>
                            <select id="categoryId" name="categoryId" defaultValue="" className={selectClass}>
                                <option value="">Sin categoría</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="tags">Etiquetas</Label>
                            <Input id="tags" name="tags" placeholder="separadas por coma" />
                        </div>
                        {SCALES.map((s) => (
                            <div key={s.name} className="space-y-1">
                                <Label htmlFor={s.name}>{s.label} (1-5)</Label>
                                <select id={s.name} name={s.name} defaultValue={s.def} className={selectClass}>
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <option key={n} value={n}>{n}</option>
                                    ))}
                                </select>
                            </div>
                        ))}

                        <div className="space-y-1">
                            <Label htmlFor="estimatedMinutes">Tiempo estimado (min)</Label>
                            <Input id="estimatedMinutes" name="estimatedMinutes" type="number" min={1} />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="maxMinutes">Máximo a invertir (min)</Label>
                            <Input id="maxMinutes" name="maxMinutes" type="number" min={1} />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="dueDate">Fecha límite</Label>
                            <Input id="dueDate" name="dueDate" type="date" />
                        </div>
                    </div>
                </div>
            </details>

            {error && <p className="text-sm text-destructive">{error}</p>}
        </form>
    );
}