
"use client";

import { useState, useTransition } from "react";
import { createItem } from "@/app/actions/items";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { DurationPicker } from "@/components/custom/duration-picker";
import { DatePickerField } from "@/components/custom/date-picker-field";
import type { CategoryView } from "@/lib/items/types";

const SCALES = [
    { name: "importance", label: "Importancia", def: 3 },
    { name: "interest", label: "Interés", def: 3 },
    { name: "difficulty", label: "Dificultad", def: 3 },
    { name: "value", label: "Valor esperado", def: 3 },
    { name: "urgency", label: "Urgencia", def: 1 },
];

export function QuickCapture({
    categories,
}: {
    categories: CategoryView[];
}) {
    const [error, setError] = useState<string | null>(null);
    const [open, setOpen] = useState(false);
    const [formKey, setFormKey] = useState(0);
    const [pending, start] = useTransition();

    function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form));

        if (data.categoryId === "none") {
            delete data.categoryId;
        }

        const entries = Object.entries(data).filter(
            ([, value]) => value !== ""
        );

        start(async () => {
            const res = await createItem(Object.fromEntries(entries));

            if (res.ok) {
                setError(null);
                setFormKey((key) => key + 1);
                setOpen(false);
            } else {
                setError(res.error);
            }
        });
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                render={<Button variant="default">Nueva tarea</Button>}
            />

            <DialogContent className="sm:max-w-xl max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Tarea</DialogTitle>
                    <DialogDescription>
                        Anota rápidamente una idea o proyecto para que no se te olvide.
                    </DialogDescription>
                </DialogHeader>

                <form
                    key={formKey}
                    onSubmit={onSubmit}
                    className="space-y-6"
                >
                    <section className="space-y-3">
                        <div className="space-y-3">
                            <div className="space-y-1">
                                <Label htmlFor="title">Nombre</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    placeholder="¿Qué se te ocurrió?"
                                    required
                                    maxLength={200}
                                />
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="description">
                                    Descripción
                                </Label>
                                <Textarea
                                    id="description"
                                    name="description"
                
                                    placeholder="Cuéntanos un poco más..."
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <Label>Tipo</Label>
                                    <Select name="kind" defaultValue="idea">
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Tipo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="idea">
                                                Idea
                                            </SelectItem>
                                            <SelectItem value="project">
                                                Proyecto
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1">
                                    <Label>Categoría</Label>
                                    <Select
                                        name="categoryId"
                                        defaultValue="none"
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Categoría" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="none">
                                                Sin categoría
                                            </SelectItem>
                                            {categories.map((c) => (
                                                <SelectItem
                                                    key={c.id}
                                                    value={c.id}
                                                >
                                                    {c.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="tags">Etiquetas</Label>
                                <Input
                                    id="tags"
                                    name="tags"
                                    placeholder="Ej: programación, aprendizaje, personal"
                                />
                            </div>
                        </div>
                    </section>

                    <div className="border-t" />

                
                    <section className="space-y-3">

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {SCALES.map((s) => (
                                <div key={s.name} className="space-y-1">
                                    <Label>{s.label}</Label>

                                    <Select
                                        name={s.name}
                                        defaultValue={String(s.def)}
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue />
                                        </SelectTrigger>

                                        <SelectContent>
                                            {[1, 2, 3, 4, 5].map((n) => (
                                                <SelectItem
                                                    key={n}
                                                    value={String(n)}
                                                >
                                                    {n}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            ))}
                        </div>
                    </section>

                    <div className="border-t" />
                    <section className="space-y-3">

                        <div className="grid grid-cols-2 gap-3">
                            <DurationPicker
                                name="estimatedMinutes"
                                label="Tiempo estimado"
                            />

                            <DurationPicker
                                name="maxMinutes"
                                label="Máximo a invertir"
                            />

                            <div className="col-span-2">
                                <DatePickerField
                                    name="dueDate"
                                    label="Fecha límite"
                                />
                            </div>
                        </div>
                    </section>

                    {error && (
                        <p className="text-sm text-destructive">
                            {error}
                        </p>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                        >
                            Cancelar
                        </Button>

                        <Button type="submit" disabled={pending}>
                            {pending ? "Guardando…" : "Guardar"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
