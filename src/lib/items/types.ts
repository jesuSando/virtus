import type { Tier } from "@/lib/scoring/score";

export const STATUS_LABELS: Record<string, string> = {
    idea: "Idea",
    pending: "Pendiente",
    active: "Activo",
    paused: "Pausado",
    completed: "Completado",
};

export type SubtaskView = { id: string; title: string; done: boolean };

export type ItemView = {
    id: string;
    title: string;
    description: string | null;
    kind: string;
    status: string;
    score: number;
    overBudget: boolean;
    tier: Tier;
    importance: number;
    interest: number;
    difficulty: number;
    value: number;
    urgency: number;
    estimatedMinutes: number | null;
    maxMinutes: number | null;
    dueDate: string | null; // yyyy-mm-dd
    progress: number;
    subtasks: SubtaskView[];
    category: CategoryView | null;
    tags: string[];
};

export type CategoryView = { id: string; name: string; color: string };