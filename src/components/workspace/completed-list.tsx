import { connection } from "next/server";
import { CheckCircle2 } from "lucide-react";
import { getRankedItems } from "@/lib/items/queries";
import { toView } from "@/lib/items/to-view";
import { ItemRow } from "@/components/item-row";

export async function CompletedList() {
    await connection();
    const ranked = await getRankedItems();

    const done = ranked
        .filter((i) => i.status === "completed")
        .sort((a, b) => (b.completedAt?.getTime() ?? 0) - (a.completedAt?.getTime() ?? 0));

    if (done.length === 0) {
        return (
            <div className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                <CheckCircle2 className="size-5 text-muted-foreground" />
                <p className="text-sm font-medium">Aún no has completado nada</p>
                <p className="max-w-sm text-sm text-muted-foreground">
                    Cuando termines una idea o proyecto, aparecerá aquí.
                </p>
            </div>
        );
    }

    return (
        <section className="space-y-4">
            <p className="text-sm text-muted-foreground">
                <span className="font-medium tabular-nums text-foreground">{done.length}</span>{" "}
                {done.length === 1 ? "elemento completado" : "elementos completados"}.
            </p>

            <ul className="space-y-2">
                {done.map((i) => (
                    <ItemRow key={i.id} item={toView(i)} />
                ))}
            </ul>
        </section>
    );
}