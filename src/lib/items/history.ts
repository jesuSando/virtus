import { STATUS_LABELS } from "./types";

const TITLES: Record<string, string> = {
    created: "Creado",
    updated: "Editado",
    status_changed: "Estado cambiado",
    converted: "Convertido en proyecto",
    touched: "Revisado",
};

const LABELS: Record<string, string> = {
    title: "Título",
    description: "Descripción",
    status: "Estado",
    importance: "Importancia",
    interest: "Interés",
    difficulty: "Dificultad",
    value: "Valor",
    urgency: "Urgencia",
    estimatedMinutes: "Tiempo estimado (min)",
    maxMinutes: "Máximo (min)",
    dueDate: "Fecha límite",
    category: "Categoría",
    tags: "Etiquetas",
};

function fmt(key: string, v: unknown): string {
    if (v === null || v === undefined || v === "") return "—";
    if (key === "status") return STATUS_LABELS[String(v)] ?? String(v);
    if (Array.isArray(v)) return v.length ? v.map(String).join(", ") : "—";
    return String(v);
}

export function describeEvent(type: string, payload: string | null) {
    const lines: string[] = [];
    if (payload) {
        try {
            const data = JSON.parse(payload) as Record<string, unknown>;
            for (const [key, change] of Object.entries(data)) {
                if (!change || typeof change !== "object" || !("from" in change) || !("to" in change)) {
                    continue; // payload antiguo (formulario completo): se ignora
                }
                const { from, to } = change as { from: unknown; to: unknown };
                const label = LABELS[key] ?? key;
                lines.push(
                    key === "description"
                        ? `${label}: modificada`
                        : `${label}: ${fmt(key, from)} → ${fmt(key, to)}`,
                );
            }
        } catch {
            /* payload inválido: solo se muestra el título */
        }
    }
    return { title: TITLES[type] ?? type, lines };
}