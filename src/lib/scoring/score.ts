import type { Weights } from "./weights";

export type ScorableItem = {
    status: string;
    importance: number;
    interest: number;
    difficulty: number;
    value: number;
    urgency: number;
    createdAt: Date;
    dueDate: Date | null;
    estimatedMinutes: number | null;
    maxMinutes: number | null;
};

const DAY = 86_400_000;
const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);
const norm = (x: number) => clamp01((x - 1) / 4); // escala 1-5 → 0-1

export function ageFactor(createdAt: Date, now: Date, capDays: number): number {
    const days = Math.max(0, Math.floor((now.getTime() - createdAt.getTime()) / DAY));
    return clamp01(days / capDays);
}

export function urgencyFactor(item: ScorableItem, now: Date): number {
    const manual = norm(item.urgency);
    if (!item.dueDate) return manual;
    const daysLeft = (item.dueDate.getTime() - now.getTime()) / DAY;
    const fromDeadline = clamp01(1 - daysLeft / 30); // rampa durante los últimos 30 días
    return Math.max(manual, fromDeadline);
}

type FactorKey = "importance" | "interest" | "difficulty" | "value" | "urgency" | "age";
const KEYS: FactorKey[] = ["importance", "interest", "difficulty", "value", "urgency", "age"];

/** Puntuación 0-100 con un decimal. Los completados puntúan 0. */
export function computeScore(item: ScorableItem, weights: Weights, now = new Date()): number {
    if (item.status === "completed") return 0;

    const factors: Record<FactorKey, number> = {
        importance: norm(item.importance),
        interest: norm(item.interest),
        difficulty: norm(item.difficulty),
        value: norm(item.value),
        urgency: urgencyFactor(item, now),
        age: ageFactor(item.createdAt, now, weights.ageCapDays),
    };

    let total = 0;
    let sum = 0;
    for (const key of KEYS) {
        const weight = weights[key];
        const f = weight >= 0 ? factors[key] : 1 - factors[key]; // peso negativo = invierte
        total += Math.abs(weight) * f;
        sum += Math.abs(weight);
    }
    return sum === 0 ? 0 : Math.round((total / sum) * 1000) / 10;
}

/** Aviso informativo: nunca modifica la puntuación (modo sin culpa). */
export function timeFlags(item: ScorableItem) {
    const { estimatedMinutes: est, maxMinutes: max } = item;
    return { overBudget: est != null && max != null && est > max };
}

/** Para "tengo X minutos": si no hay estimación, se asume que puede caber. */
export function fitsAvailable(
    item: Pick<ScorableItem, "estimatedMinutes">,
    availableMinutes: number,
): boolean {
    return item.estimatedMinutes == null || item.estimatedMinutes <= availableMinutes;
}

export function rankItems<T extends ScorableItem & { id: string }>(
    items: T[],
    weights: Weights,
    now = new Date(),
) {
    return items
        .map((item) => ({ ...item, score: computeScore(item, weights, now) }))
        .sort((a, b) => b.score - a.score);
}

/** Tamaño de tarjeta del Bento según el ranking (no según umbrales absolutos). */
export type Tier = "hero" | "wide" | "normal";

export function assignTiers(scored: { id: string; score: number }[]): Map<string, Tier> {
    const sorted = [...scored].sort((a, b) => b.score - a.score);
    const n = sorted.length;
    const heroN = n === 0 ? 0 : Math.min(Math.ceil(n * 0.1), 2);
    const wideN = Math.ceil(n * 0.25);

    const tiers = new Map<string, Tier>();
    sorted.forEach((it, i) => {
        tiers.set(it.id, i < heroN ? "hero" : i < heroN + wideN ? "wide" : "normal");
    });
    return tiers;
}