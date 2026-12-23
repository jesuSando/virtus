"use client";

import { useEffect, useState, useTransition } from "react";
import { Check } from "lucide-react";
import { saveWeights } from "@/app/actions/settings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { DEFAULT_WEIGHTS, type Weights } from "@/lib/scoring/weights";

const FIELDS = [
    { key: "importance", label: "Importancia", hint: "Cuánto pesa lo importante que es para ti." },
    { key: "interest", label: "Interés y motivación", hint: "Cuánto te apetece hacerlo." },
    { key: "difficulty", label: "Dificultad", hint: "Positivo: favorece retos. Negativo: favorece lo fácil." },
    { key: "value", label: "Valor esperado", hint: "Beneficio que esperas obtener." },
    { key: "urgency", label: "Urgencia", hint: "Incluye la fecha límite si la hay." },
    { key: "age", label: "Antigüedad", hint: "Empuja ideas que llevan tiempo esperando." },
] as const;

function formatWeight(n: number) {
    return n > 0 ? `+${n}` : String(n);
}

export function WeightsForm({ initial }: { initial: Weights }) {
    const [w, setW] = useState<Weights>(initial);
    const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
    const [pending, start] = useTransition();

    // El mensaje desaparece solo
    useEffect(() => {
        if (!msg) return;
        const t = setTimeout(() => setMsg(null), 2500);
        return () => clearTimeout(t);
    }, [msg]);

    function save(next: Weights) {
        start(async () => {
            const res = await saveWeights(next);
            setMsg(res.ok ? { ok: true, text: "Guardado" } : { ok: false, text: res.error });
        });
    }

    return (
        <div className={cn("space-y-6", pending && "opacity-70")}>
            <div className="divide-y">
                {FIELDS.map((f) => (
                    <div key={f.key} className="space-y-2.5 py-4 first:pt-0">
                        <div className="flex items-baseline justify-between gap-3">
                            <Label htmlFor={f.key}>{f.label}</Label>
                            <span
                                className={cn(
                                    "min-w-10 rounded-md bg-muted px-2 py-0.5 text-center text-xs font-medium tabular-nums",
                                    w[f.key] === 0 && "text-muted-foreground",
                                )}
                            >
                                {formatWeight(w[f.key])}
                            </span>
                        </div>

                        <Slider
                            id={f.key}
                            value={w[f.key]}
                            onValueChange={(v) => setW({ ...w, [f.key]: v })}
                            min={-10}
                            max={10}
                            step={0.5}
                        />

                        <p className="text-xs text-muted-foreground">{f.hint}</p>
                    </div>
                ))}

                <div className="space-y-2 pt-4">
                    <Label htmlFor="ageCapDays">Días hasta el tope de antigüedad</Label>
                    <Input
                        id="ageCapDays"
                        type="number"
                        min={1}
                        max={730}
                        value={w.ageCapDays}
                        onChange={(e) => setW({ ...w, ageCapDays: Number(e.target.value) })}
                        className="w-32"
                    />
                    <p className="text-xs text-muted-foreground">
                        A partir de ahí la antigüedad deja de sumar.
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t pt-4">
                <Button
                    variant="ghost"
                    disabled={pending}
                    onClick={() => {
                        setW(DEFAULT_WEIGHTS);
                        save(DEFAULT_WEIGHTS);
                    }}
                >
                    Restablecer
                </Button>

                <div className="flex items-center gap-3">
                    {msg && (
                        <span
                            className={cn(
                                "flex items-center gap-1 text-sm",
                                msg.ok ? "text-muted-foreground" : "text-destructive",
                            )}
                        >
                            {msg.ok && <Check className="size-3.5" />}
                            {msg.text}
                        </span>
                    )}
                    <Button disabled={pending} onClick={() => save(w)}>
                        {pending ? "Guardando…" : "Guardar"}
                    </Button>
                </div>
            </div>
        </div>
    );
}