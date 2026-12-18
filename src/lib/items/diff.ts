import type { z } from "zod";
import type { updateItemSchema } from "./schemas";

type Parsed = z.infer<typeof updateItemSchema>;

type Existing = {
    title: string;
    description: string | null;
    status: string;
    importance: number;
    interest: number;
    difficulty: number;
    value: number;
    urgency: number;
    estimatedMinutes: number | null;
    maxMinutes: number | null;
    dueDate: Date | null;
    categoryId: string | null;
    tags: { name: string }[];
};

const iso = (d: Date | null | undefined) => (d ? d.toISOString().slice(0, 10) : null);

export function diffItem(
    existing: Existing,
    input: Parsed,
    categoryName: (id: string | null) => string | null,
) {
    const changes: Record<string, { from: unknown; to: unknown }> = {};

    // `to === undefined` significa "este campo no se envió": no es un cambio
    const check = (key: string, from: unknown, to: unknown) => {
        if (to === undefined) return;
        if (JSON.stringify(from) !== JSON.stringify(to)) changes[key] = { from, to };
    };

    check("title", existing.title, input.title);
    check(
        "description",
        existing.description ?? null,
        input.description === undefined ? undefined : input.description || null,
    );
    check("status", existing.status, input.status);
    check("importance", existing.importance, input.importance);
    check("interest", existing.interest, input.interest);
    check("difficulty", existing.difficulty, input.difficulty);
    check("value", existing.value, input.value);
    check("urgency", existing.urgency, input.urgency);
    check(
        "estimatedMinutes",
        existing.estimatedMinutes,
        input.estimatedMinutes === undefined ? undefined : (input.estimatedMinutes ?? null),
    );
    check(
        "maxMinutes",
        existing.maxMinutes,
        input.maxMinutes === undefined ? undefined : (input.maxMinutes ?? null),
    );
    check(
        "dueDate",
        iso(existing.dueDate),
        input.dueDate === undefined ? undefined : iso(input.dueDate),
    );
    check(
        "category",
        categoryName(existing.categoryId),
        input.categoryId === undefined ? undefined : categoryName(input.categoryId ?? null),
    );
    check(
        "tags",
        existing.tags.map((t) => t.name).sort(),
        input.tags === undefined ? undefined : [...input.tags].sort(),
    );

    return changes;
}