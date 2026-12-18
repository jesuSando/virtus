import { z } from "zod";

export const KINDS = ["idea", "project"] as const;
export const STATUSES = ["idea", "pending", "active", "paused", "completed"] as const;

const scale = z.coerce.number().int().min(1).max(5);
const emptyToNull = (v: unknown) => (v === "" ? null : v);
const nullableInt = z.preprocess(
    emptyToNull,
    z.coerce.number().int().min(1).max(100_000).nullable().optional(),
);
const nullableDate = z.preprocess(emptyToNull, z.coerce.date().nullable().optional());

const tagsField = z
    .preprocess(
        (v) =>
            typeof v === "string"
                ? v.split(",").map((s) => s.trim()).filter(Boolean)
                : v,
        z
            .array(z.string().trim().toLowerCase().min(1).max(30))
            .max(10, "Máximo 10 etiquetas")
            .transform((arr) => [...new Set(arr)]),
    )
    .optional();

// Sin defaults aquí a propósito: los defaults viven en Prisma, así un update parcial
// nunca pisa campos que no se enviaron.
export const createItemSchema = z.object({
    title: z.string().trim().min(1, "El título es obligatorio").max(200),
    description: z.string().trim().max(5000).optional(),
    kind: z.enum(KINDS).optional(),
    status: z.enum(STATUSES).optional(),
    importance: scale.optional(),
    interest: scale.optional(),
    difficulty: scale.optional(),
    value: scale.optional(),
    urgency: scale.optional(),
    estimatedMinutes: nullableInt,
    maxMinutes: nullableInt,
    dueDate: nullableDate,
    categoryId: z.preprocess(emptyToNull, z.string().max(40).nullable().optional()),
    tags: tagsField,
});

export const updateItemSchema = createItemSchema.partial();