import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getForgotten } from "@/lib/items/queries";
import { RecoverRow } from "@/components/recover-row";

async function Loader() {
    await connection();
    const items = await getForgotten(30);

    if (items.length === 0) {
        return <p className="text-muted-foreground">Nada olvidado. Todo está al día.</p>;
    }

    return (
        <ul className="space-y-2">
            {items.map((i) => (
                <RecoverRow key={i.id} item={i} />
            ))}
        </ul>
    );
}


export default function RecoverPage() {
    return (
        <main className="mx-auto max-w-3xl space-y-6 p-6">
            <header className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Olvidados</h1>
                <Link href="/" className="text-sm text-muted-foreground hover:underline">← Tablero</Link>
            </header>

            <p className="text-sm text-muted-foreground">
                Proyectos pausados e ideas que llevan más de 30 días sin tocarse. No hay prisa:
                puedes reactivarlos, dejarlos como están o ignorar esta lista.
            </p>

            <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
                <Loader />
            </Suspense>
        </main>
    );
}