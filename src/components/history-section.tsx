"use client";

import { useState, useTransition } from "react";
import { getItemHistory } from "@/app/actions/history";
import { describeEvent } from "@/lib/items/history";

type Row = { id: string; type: string; at: string; payload: string | null };

export function HistorySection({ itemId }: { itemId: string }) {
    const [events, setEvents] = useState<Row[] | null>(null);
    const [loading, start] = useTransition();

    function load() {
        if (events) return;
        start(async () => setEvents(await getItemHistory(itemId)));
    }

    return (
        <details onToggle={(e) => e.currentTarget.open && load()} className="text-sm">
            <summary className="cursor-pointer font-medium">Historial</summary>

            <div className="mt-2 space-y-3">
                {loading && <p className="text-muted-foreground">Cargando…</p>}
                {events?.length === 0 && <p className="text-muted-foreground">Sin eventos.</p>}

                {events?.map((ev) => {
                    const { title, lines } = describeEvent(ev.type, ev.payload);
                    return (
                        <div key={ev.id} className="border-l-2 pl-3">
                            <p>
                                {title}{" "}
                                <span className="text-xs text-muted-foreground">
                                    · {new Date(ev.at).toLocaleString("es-CL")}
                                </span>
                            </p>
                            {lines.map((l) => (
                                <p key={l} className="text-xs text-muted-foreground">{l}</p>
                            ))}
                        </div>
                    );
                })}
            </div>
        </details>
    );
}