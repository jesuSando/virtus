
import { cn } from "@/lib/utils";

export type Note = {
    title: string;
    tag: string;
    tone: "card" | "primary" | "muted" | "accent";
    progress?: number;
};

const TONES: Record<Note["tone"], string> = {
    card: "bg-slate-800/90 border-slate-700/80",
    primary: "bg-blue-950/90 border-blue-800/70",
    muted: "bg-slate-900/90 border-slate-700/70",
    accent: "bg-indigo-950/90 border-indigo-800/70",
};

export function NoteCard({ title, tag, tone, progress }: Note) {
    return (
        <article
            className={cn(
                "flex h-full w-full flex-col justify-between",
                "rounded-xl border p-4 text-slate-100",
                "text-left transition-colors",
                TONES[tone],
            )}
        >
            {/* Cabecera */}
            <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-medium text-slate-400">
                    {tag}
                </span>

                <span className="size-2 shrink-0 rounded-full bg-primary/50" />
            </div>

            {/* Título */}
            <div className="py-5">
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug tracking-tight">
                    {title}
                </h3>
            </div>

            {/* Pie */}
            <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>{progress !== undefined ? "Progreso" : "Proyecto"}</span>
                    {progress !== undefined && (
                        <span className="tabular-nums">{progress}%</span>
                    )}
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    {progress !== undefined && (
                        <div
                            className="h-full rounded-full bg-blue-400/80"
                            style={{ width: `${progress}%` }}
                        />
                    )}
                </div>
            </div>
        </article>
    );
}
