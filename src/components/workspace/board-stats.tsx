import { connection } from "next/server";
import { getRankedItems } from "@/lib/items/queries";

export async function BoardStats() {
    await connection();
    const ranked = await getRankedItems();

    const done = ranked.filter((i) => i.status === "completed").length;
    const open = ranked.length - done;

    return (
        <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground tabular-nums">{open}</span> en el tablero ·{" "}
            <span className="font-medium text-foreground tabular-nums">{done}</span> completados ·{" "}
            <span className="font-medium text-foreground tabular-nums">{ranked.length}</span> en total
        </p>
    );
}