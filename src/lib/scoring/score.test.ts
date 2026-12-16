import { describe, expect, it } from "vitest";
import { assignTiers, computeScore, timeFlags, type ScorableItem } from "./score";
import { DEFAULT_WEIGHTS } from "./weights";

const NOW = new Date("2026-12-16T12:00:00Z");
const daysAgo = (d: number) => new Date(NOW.getTime() - d * 86_400_000);

const base: ScorableItem = {
    status: "pending",
    importance: 3, interest: 3, difficulty: 3, value: 3, urgency: 1,
    createdAt: NOW,
    dueDate: null,
    estimatedMinutes: null,
    maxMinutes: null,
};

const score = (item: Partial<ScorableItem>, weights = DEFAULT_WEIGHTS) =>
    computeScore({ ...base, ...item }, weights, NOW);

describe("computeScore", () => {
    it("completados puntúan 0", () => {
        expect(score({ status: "completed", importance: 5 })).toBe(0);
    });

    it("máximo = 100 y mínimo = 0", () => {
        const max = { importance: 5, interest: 5, difficulty: 5, value: 5, urgency: 5, createdAt: daysAgo(400) };
        const min = { importance: 1, interest: 1, difficulty: 1, value: 1, urgency: 1 };
        expect(score(max)).toBe(100);
        expect(score(min)).toBe(0);
    });

    it("la antigüedad sube de forma lineal y se detiene en el tope", () => {
        const s0 = score({ createdAt: daysAgo(0) });
        const s30 = score({ createdAt: daysAgo(30) });
        const s90 = score({ createdAt: daysAgo(90) });
        const s365 = score({ createdAt: daysAgo(365) });
        expect(s0).toBeLessThan(s30);
        expect(s30).toBeLessThan(s90);
        expect(s90).toBe(s365);
    });

    it("una fecha límite cercana sube la urgencia efectiva", () => {
        const tomorrow = new Date(NOW.getTime() + 86_400_000);
        expect(score({ dueDate: tomorrow })).toBeGreaterThan(score({ dueDate: null }));
    });

    it("más difícil = más puntos por defecto; peso negativo lo invierte", () => {
        expect(score({ difficulty: 5 })).toBeGreaterThan(score({ difficulty: 1 }));
        const inverted = { ...DEFAULT_WEIGHTS, difficulty: -1 };
        expect(score({ difficulty: 5 }, inverted)).toBeLessThan(score({ difficulty: 1 }, inverted));
    });

    it("pasarse del tiempo máximo avisa pero no penaliza", () => {
        const over = { estimatedMinutes: 600, maxMinutes: 60 };
        expect(timeFlags({ ...base, ...over }).overBudget).toBe(true);
        expect(timeFlags(base).overBudget).toBe(false);
        expect(score(over)).toBe(score({}));
    });
});

describe("assignTiers", () => {
    it("asigna hero, wide y normal según el ranking", () => {
        const items = Array.from({ length: 10 }, (_, i) => ({ id: `i${i}`, score: 100 - i * 5 }));
        const tiers = assignTiers(items);
        expect(tiers.get("i0")).toBe("hero");
        expect(tiers.get("i1")).toBe("wide");
        expect(tiers.get("i9")).toBe("normal");
    });
});