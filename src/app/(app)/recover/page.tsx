import { Suspense } from "react";
import { connection } from "next/server";
import { getForgotten } from "@/lib/items/queries";
import { RecoverRow } from "@/components/recover-row";
import { Archive, Clock3 } from "lucide-react";

async function Loader() {
    await connection();
    const items = await getForgotten(30);

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-muted/20 px-6 py-16 text-center">
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-muted">
                    <Archive className="size-5 text-muted-foreground" />
                </div>
                <h3 className="font-medium">Todo está al día</h3>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    No tienes ideas ni proyectos olvidados. Sigue construyendo a tu ritmo.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {items.map((item) => (
                <RecoverRow key={item.id} item={item} />
            ))}
        </div>
    );
}

export default function RecoverPage() {
    return (
        <main className="mx-auto w-full max-w-7xl space-y-8 p-4 md:p-8">
            <header className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Archive className="size-4" />
                    <span>Espacio personal</span>
                    <span>/</span>
                    <span>Olvidados</span>
                </div>

                <div>
                    <h1 className="text-3xl font-semibold tracking-tight">
                        Olvidados<span className="text-muted-foreground">.</span>
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        Ideas y proyectos que llevan más de 30 días sin actividad.
                        No tienes que hacer nada con ellos; puedes retomarlos cuando quieras.
                    </p>
                </div>
            </header>

            <section className="space-y-4">
                <div className="flex items-center gap-2">
                    <Clock3 className="size-4 text-muted-foreground" />
                    <h2 className="text-sm font-medium">En pausa por el tiempo</h2>
                </div>

                <Suspense
                    fallback={
                        <p className="text-sm text-muted-foreground">
                            Cargando elementos...
                        </p>
                    }
                >
                    <Loader />
                </Suspense>
            </section>
        </main>
    );
}