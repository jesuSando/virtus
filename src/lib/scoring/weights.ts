import { z } from "zod";

const w = (def: number) => z.number().min(-10).max(10).default(def);

export const weightsSchema = z.object({
    importance: w(3),
    interest: w(2),
    difficulty: w(1), // positivo: más difícil = más puntos. Negativo: se invierte.
    value: w(2),
    urgency: w(2),
    age: w(1.5),
    ageCapDays: z.number().int().min(1).max(730).default(90),
});

export type Weights = z.infer<typeof weightsSchema>;

export const DEFAULT_WEIGHTS: Weights = weightsSchema.parse({});

/** Lee el JSON guardado en User.weights; si está vacío o corrupto, usa los defaults. */
export function parseWeights(raw: string | null | undefined): Weights {
    try {
        return weightsSchema.parse(JSON.parse(raw || "{}"));
    } catch {
        return DEFAULT_WEIGHTS;
    }
}