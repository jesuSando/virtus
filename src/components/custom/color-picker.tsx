"use client";

import { useEffect, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { Check, Copy, Pipette } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const DEFAULT_PRESETS = [
    "#fbf8cc", "#fde4cf", "#ffcfd2", "#f1c0e8", "#cfbaf0", "#a3c4f3", "#90dbf4", "#8eecf5", "#98f5e1", "#b9fbc0"
];

const HEX_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

interface ColorPickerProps {
    value: string;
    onChange: (color: string) => void;
    presets?: string[];
    className?: string;
}

export function ColorPicker({ value, onChange, presets = DEFAULT_PRESETS, className }: ColorPickerProps) {
    const [draft, setDraft] = useState(value);
    const [copied, setCopied] = useState(false);
    const [canPick, setCanPick] = useState(false);

    // EyeDropper solo existe en Chromium; se detecta en cliente para evitar errores de hidratación
    useEffect(() => setCanPick("EyeDropper" in window), []);

    // Mantiene el input sincronizado cuando cambia el valor desde fuera (picker, presets, gotero)
    useEffect(() => setDraft(value), [value]);

    function onDraftChange(raw: string) {
        setDraft(raw);
        if (HEX_RE.test(raw)) {
            onChange(raw.startsWith("#") ? raw.toLowerCase() : `#${raw.toLowerCase()}`);
        }
    }

    async function pickFromScreen() {
        try {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const result = await new (window as any).EyeDropper().open();
            onChange(result.sRGBHex);
        } catch {
            /* el usuario canceló */
        }
    }

    async function copy() {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
    }

    return (
        <Popover>
            <PopoverTrigger
                render={
                    <button
                        type="button"
                        aria-label="Elegir color"
                        className={cn(
                            "h-9 w-10 shrink-0 cursor-pointer rounded-md border border-input bg-background p-1",
                            className
                        )}
                    >
                        <span className="block size-full rounded-sm" style={{ backgroundColor: value }} />
                    </button>
                }
            />


            <PopoverContent align="start" className="color-picker w-72 space-y-4 p-4">
                <HexColorPicker color={value} onChange={onChange} />

                <div className="flex items-center gap-2">
                    {canPick && (
                        <button
                            type="button"
                            onClick={pickFromScreen}
                            aria-label="Tomar color de la pantalla"
                            className="flex size-9 shrink-0 items-center justify-center rounded-md border border-input text-muted-foreground hover:text-foreground"
                        >
                            <Pipette size={16} />
                        </button>
                    )}
                    <input
                        value={draft}
                        onChange={(e) => onDraftChange(e.target.value)}
                        onBlur={() => setDraft(value)} // si quedó inválido, vuelve al último válido
                        maxLength={7}
                        spellCheck={false}
                        aria-label="Color en hexadecimal"
                        className="h-9 w-full min-w-0 rounded-md border border-input bg-background px-3 text-center font-mono text-sm focus:outline-none"
                    />
                    <button
                        type="button"
                        onClick={copy}
                        aria-label="Copiar color"
                        className="flex size-9 shrink-0 items-center justify-center rounded-md border border-input text-muted-foreground hover:text-foreground"
                    >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                </div>

                <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">Colores recomendados</p>
                    <div className="flex flex-wrap gap-2">
                        {presets.map((c) => (
                            <button
                                key={c}
                                type="button"
                                onClick={() => onChange(c)}
                                aria-label={c}
                                className={cn(
                                    "size-6 rounded-md border border-border transition-transform hover:scale-110",
                                    value.toLowerCase() === c && "ring-2 ring-ring ring-offset-2 ring-offset-background"
                                )}
                                style={{ backgroundColor: c }}
                            />
                        ))}
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
}