import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight, BarChart3 } from "lucide-react";
import { getRankedItems } from "@/lib/items/queries";

export async function BoardStats() {
    await connection();
    const ranked = await getRankedItems();

    const done = ranked.filter((i) => i.status === "completed").length;
    const open = ranked.length - done;

    return (
        <Link
            href="/stats"
            aria-label="Ver estadísticas"
            className="group inline-flex items-center gap-2.5 rounded-full border bg-background py-1 pl-1 pr-3 text-sm text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-muted/50"
        >
            <span className="flex size-6 items-center justify-center rounded-full bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <BarChart3 className="size-3.5" />
            </span>

            <span>
                <span className="font-medium tabular-nums text-foreground">{open}</span> en el tablero
            </span>
            <span className="text-border">|</span>
            <span>
                <span className="font-medium tabular-nums text-foreground">{done}</span> completados
            </span>
            <span className="hidden text-border sm:inline">|</span>
            <span className="hidden sm:inline">
                <span className="font-medium tabular-nums text-foreground">{ranked.length}</span> en total
            </span>

            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        </Link>
    );
}