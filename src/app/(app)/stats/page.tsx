import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getStats } from "@/lib/items/queries";
import { STATUS_LABELS } from "@/lib/items/types";

function Stat({ label, value }: { label: string; value: string | number }) {
    return (
        <div className="rounded-xl border p-4">
            <p className="text-2xl font-semibold tabular-nums">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
        </div>
    );
}

async function Loader() {
    await connection();
    const s = await getStats();
    const max = Math.max(1, ...s.weeks.flatMap((w) => [w.created, w.completed]));
    const pct = s.subtasks.total ? Math.round((s.subtasks.done / s.subtasks.total) * 100) : 0;

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Stat label="Elementos en total" value={s.total} />
                <Stat label="Completados" value={s.byStatus.completed ?? 0} />
                <Stat
                    label="Días promedio hasta completar"
                    value={s.avgDaysToComplete === null ? "—" : s.avgDaysToComplete}
                />
                <Stat label="Ideas convertidas en proyecto" value={s.converted} />
                <Stat label="Subtareas hechas" value={`${s.subtasks.done}/${s.subtasks.total} (${pct}%)`} />
                <Stat label="Cambios en los últimos 30 días" value={s.activity30} />
            </div>

            <section className="space-y-3">
                <h2 className="text-lg font-medium">Por estado</h2>
                <ul className="space-y-1 text-sm">
                    {Object.entries(STATUS_LABELS).map(([key, label]) => (
                        <li key={key} className="flex items-center gap-3">
                            <span className="w-24 text-muted-foreground">{label}</span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                                <div
                                    className="h-full bg-primary"
                                    style={{ width: `${s.total ? ((s.byStatus[key] ?? 0) / s.total) * 100 : 0}%` }}
                                />
                            </div>
                            <span className="w-8 text-right tabular-nums">{s.byStatus[key] ?? 0}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="space-y-3">
                <h2 className="text-lg font-medium">Últimas 8 semanas</h2>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-muted-foreground/50" /> Creados</span>
                    <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-primary" /> Completados</span>
                </div>
                <div className="flex h-40 items-end gap-3">
                    {s.weeks.map((w) => (
                        <div key={w.start} className="flex flex-1 flex-col items-center gap-1">
                            <div className="flex h-32 w-full items-end justify-center gap-1">
                                <div
                                    className="w-1/2 rounded-t bg-muted-foreground/50"
                                    style={{ height: `${(w.created / max) * 100}%` }}
                                    title={`${w.created} creados`}
                                />
                                <div
                                    className="w-1/2 rounded-t bg-primary"
                                    style={{ height: `${(w.completed / max) * 100}%` }}
                                    title={`${w.completed} completados`}
                                />
                            </div>
                            <span className="text-[10px] text-muted-foreground">{w.start.slice(5)}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default function StatsPage() {
    return (
        <main className="mx-auto max-w-3xl space-y-6 p-6">
            <header className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Estadísticas</h1>
                <Link href="/" className="text-sm text-muted-foreground hover:underline">← Tablero</Link>
            </header>

            <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
                <Loader />
            </Suspense>
        </main>
    );
}