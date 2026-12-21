import { connection } from "next/server";
import { Archive } from "lucide-react";
import { getForgotten } from "@/lib/items/queries";
import { RecoverRow } from "@/components/recover-row";

const DAYS = 30;

export async function ForgottenList() {
    await connection();
    const items = await getForgotten(DAYS);

    if (items.length === 0) {
        return (
            <div className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                <Archive className="size-5 text-muted-foreground" />
                <p className="text-sm font-medium">Todo está al día</p>
                <p className="max-w-sm text-sm text-muted-foreground">
                    No tienes ideas ni proyectos olvidados. Sigue construyendo a tu ritmo.
                </p>
            </div>
        );
    }

    return (
        <section className="space-y-4">
            <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground tabular-nums">{items.length}</span>{" "}
                {items.length === 1 ? "elemento lleva" : "elementos llevan"} más de {DAYS} días sin
                actividad. Puedes retomarlos cuando quieras.
            </p>

            <div className="space-y-3">
                {items.map((item) => (
                    <RecoverRow key={item.id} item={item} />
                ))}
            </div>
        </section>
    );
}