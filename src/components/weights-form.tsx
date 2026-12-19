"use client";

import { useState, useTransition } from "react";
import { saveWeights } from "@/app/actions/settings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { DEFAULT_WEIGHTS, type Weights } from "@/lib/scoring/weights";

const FIELDS = [
    { key: "importance", label: "Importancia", hint: "Cuánto pesa lo importante que es para ti." },
    { key: "interest", label: "Interés y motivación", hint: "Cuánto te apetece hacerlo." },
    { key: "difficulty", label: "Dificultad", hint: "Positivo: favorece retos. Negativo: favorece lo fácil." },
    { key: "value", label: "Valor esperado", hint: "Beneficio que esperas obtener." },
    { key: "urgency", label: "Urgencia", hint: "Incluye la fecha límite si la hay." },
    { key: "age", label: "Antigüedad", hint: "Empuja ideas que llevan tiempo esperando." },
] as const;

export function WeightsForm({ initial }: { initial: Weights }) {
    const [w, setW] = useState<Weights>(initial);
    const [msg, setMsg] = useState<string | null>(null);
    const [pending, start] = useTransition();

    function save(next: Weights) {
        start(async () => {
            const res = await saveWeights(next);
            setMsg(res.ok ? "Guardado" : res.error);
        });
    }

    return (
        <div className="space-y-6">
            <div className="space-y-5">
                {FIELDS.map((f) => (
                    <div key={f.key} className="space-y-1">
                        <div className="flex items-baseline justify-between">
                            <Label htmlFor={f.key}>{f.label}</Label>
                            <span className="text-sm tabular-nums text-muted-foreground">{w[f.key]}</span>
                        </div>
                        {/* <input
                            id={f.key}
                            type="range"
                            min={-10}
                            max={10}
                            step={0.5}
                            value={w[f.key]}
                            onChange={(e) => setW({ ...w, [f.key]: Number(e.target.value) })}
                            className="w-full"
                        /> */}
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

                <div className="space-y-1">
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

            <div className="flex items-center gap-3">
                <Button disabled={pending} onClick={() => save(w)}>Guardar</Button>
                <Button
                    variant="outline"
                    disabled={pending}
                    onClick={() => {
                        setW(DEFAULT_WEIGHTS);
                        save(DEFAULT_WEIGHTS);
                    }}
                >
                    Restablecer
                </Button>
                {msg && <span className="text-sm text-muted-foreground">{msg}</span>}
            </div>
        </div>
    );
}