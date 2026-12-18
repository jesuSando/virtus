"use client";

import { useState, useTransition } from "react";
import { createCategory, deleteCategory } from "@/app/actions/taxonomy";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CategoryView } from "@/lib/items/types";

export function CategoriesManager({ categories }: { categories: CategoryView[] }) {
    const [name, setName] = useState("");
    const [color, setColor] = useState("#6366f1");
    const [error, setError] = useState<string | null>(null);
    const [confirmId, setConfirmId] = useState<string | null>(null);
    const [pending, start] = useTransition();

    function onAdd(e: React.FormEvent) {
        e.preventDefault();
        start(async () => {
            const res = await createCategory({ name, color });
            if (res.ok) {
                setName("");
                setError(null);
            } else {
                setError(res.error);
            }
        });
    }

    return (
        <div className={`space-y-4 ${pending ? "opacity-70" : ""}`}>
            {categories.length === 0 ? (
                <p className="text-sm text-muted-foreground">Todavía no tienes categorías.</p>
            ) : (
                <ul className="space-y-2">
                    {categories.map((c) => (
                        <li key={c.id} className="flex items-center gap-3 rounded-lg border p-2 text-sm">
                            <span className="size-3 rounded-full" style={{ backgroundColor: c.color }} />
                            <span className="flex-1">{c.name}</span>
                            <Button
                                size="sm"
                                variant={confirmId === c.id ? "destructive" : "ghost"}
                                onClick={() => {
                                    if (confirmId !== c.id) return setConfirmId(c.id);
                                    setConfirmId(null);
                                    start(() => void deleteCategory(c.id));
                                }}
                            >
                                {confirmId === c.id ? "¿Seguro? Borrar" : "Borrar"}
                            </Button>
                        </li>
                    ))}
                </ul>
            )}

            <form onSubmit={onAdd} className="flex items-center gap-2">
                <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="h-9 w-10 cursor-pointer rounded-md border border-input bg-background p-1"
                    aria-label="Color"
                />
                <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nueva categoría"
                    maxLength={40}
                />
                <Button type="submit" disabled={pending || !name.trim()}>Añadir</Button>
            </form>

            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
    );
}