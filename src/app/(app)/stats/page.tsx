import { Suspense } from "react";
import { connection } from "next/server";
import {
    Activity,
    CheckCircle2,
    GitBranch,
    Layers,
    ListChecks,
    Timer,
} from "lucide-react";
import { getStats } from "@/lib/items/queries";
import { STATUS_LABELS } from "@/lib/items/types";
import { PageBackButton } from "@/components/page-back-button";

type IconType = React.ComponentType<{ className?: string }>;

function Stat({
    icon: Icon,
    label,
    value,
    children,
}: {
    icon: IconType;
    label: string;
    value: string | number;
    children?: React.ReactNode;
}) {
    return (
        <div className="space-y-3 rounded-xl border bg-background p-4">
            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{label}</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <Icon className="size-4" />
                </span>
            </div>
            <p className="text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
            {children}
        </div>
    );
}

function Card({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <section className="space-y-5 rounded-xl border bg-background p-4 md:p-6">
            <header className="space-y-1">
                <h2 className="text-sm font-medium">{title}</h2>
                {description && <p className="text-sm text-muted-foreground">{description}</p>}
            </header>
            {children}
        </section>
    );
}

function formatWeek(start: string) {
    const [, m, d] = start.slice(0, 10).split("-");
    return `${d}/${m}`;
}

async function Loader() {
    await connection();
    const s = await getStats();

    const max = Math.max(1, ...s.weeks.flatMap((w) => [w.created, w.completed]));
    const pct = s.subtasks.total ? Math.round((s.subtasks.done / s.subtasks.total) * 100) : 0;

    return (
        <div className="space-y-6">
            {/* KPIs */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                <Stat icon={Layers} label="Elementos en total" value={s.total} />
                <Stat icon={CheckCircle2} label="Completados" value={s.byStatus.completed ?? 0} />
                <Stat
                    icon={Timer}
                    label="Días promedio hasta completar"
                    value={s.avgDaysToComplete === null ? "—" : s.avgDaysToComplete}
                />
                <Stat icon={GitBranch} label="Ideas convertidas en proyecto" value={s.converted} />
                <Stat
                    icon={ListChecks}
                    label="Subtareas hechas"
                    value={`${s.subtasks.done}/${s.subtasks.total}`}
                >
                    <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                            <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs tabular-nums text-muted-foreground">{pct}%</span>
                    </div>
                </Stat>
                <Stat icon={Activity} label="Cambios en los últimos 30 días" value={s.activity30} />
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-2">
                {/* Por estado */}
                <Card title="Por estado" description="Cómo se reparten tus elementos hoy.">
                    <ul className="space-y-3 text-sm">
                        {Object.entries(STATUS_LABELS).map(([key, label]) => {
                            const count = s.byStatus[key] ?? 0;
                            const share = s.total ? (count / s.total) * 100 : 0;

                            return (
                                <li key={key} className="space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <span>{label}</span>
                                        <span className="tabular-nums text-muted-foreground">
                                            <span className="font-medium text-foreground">{count}</span>
                                            {" · "}
                                            {Math.round(share)}%
                                        </span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-primary transition-all"
                                            style={{ width: `${share}%` }}
                                        />
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </Card>

                {/* Últimas 8 semanas */}
                <Card title="Últimas 8 semanas" description="Elementos creados y completados por semana.">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-muted-foreground/40" /> Creados
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-primary" /> Completados
                        </span>
                    </div>

                    <div className="flex gap-3">
                        {/* Eje Y */}
                        <div className="flex h-44 flex-col justify-between text-[10px] tabular-nums text-muted-foreground">
                            <span>{max}</span>
                            <span>0</span>
                        </div>

                        <div className="flex-1">
                            <div className="relative h-44">
                                {/* Líneas guía */}
                                <div className="absolute inset-0 flex flex-col justify-between" aria-hidden>
                                    <div className="border-t border-dashed" />
                                    <div className="border-t border-dashed" />
                                    <div className="border-t" />
                                </div>

                                {/* Barras */}
                                <div className="relative flex h-full items-end gap-2">
                                    {s.weeks.map((w) => (
                                        <div
                                            key={w.start}
                                            className="group/week relative flex h-full flex-1 items-end justify-center gap-1 rounded-md px-0.5 transition-colors hover:bg-muted/50"
                                        >
                                            <div
                                                className="w-1/2 max-w-4 rounded-t bg-muted-foreground/40"
                                                style={{ height: `${(w.created / max) * 100}%` }}
                                            />
                                            <div
                                                className="w-1/2 max-w-4 rounded-t bg-primary"
                                                style={{ height: `${(w.completed / max) * 100}%` }}
                                            />

                                            {/* Tooltip */}
                                            <div className="pointer-events-none absolute -top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-xs text-popover-foreground opacity-0 shadow-sm transition-opacity group-hover/week:opacity-100">
                                                <span className="font-medium tabular-nums">{w.created}</span> creados ·{" "}
                                                <span className="font-medium tabular-nums">{w.completed}</span> completados
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Etiquetas X */}
                            <div className="mt-2 flex gap-2">
                                {s.weeks.map((w) => (
                                    <span
                                        key={w.start}
                                        className="flex-1 text-center text-[10px] tabular-nums text-muted-foreground"
                                    >
                                        {formatWeek(w.start)}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}

function StatsSkeleton() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="h-28 animate-pulse rounded-xl border bg-muted/40" />
                ))}
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="h-72 animate-pulse rounded-xl border bg-muted/40" />
                <div className="h-72 animate-pulse rounded-xl border bg-muted/40" />
            </div>
        </div>
    );
}

export default function StatsPage() {
    return (
        <main className="mx-auto w-full max-w-7xl space-y-8 p-4 md:p-8">
            <header className="flex items-center gap-3">
                <PageBackButton />

                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                        Estadísticas
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Un vistazo a cómo avanzas con tus ideas y proyectos.
                    </p>
                </div>
            </header>

            <Suspense fallback={<StatsSkeleton />}>
                <Loader />
            </Suspense>
        </main>
    );
}