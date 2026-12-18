import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";
import { getCategories } from "@/lib/items/queries";
import { parseWeights } from "@/lib/scoring/weights";
import { WeightsForm } from "@/components/weights-form";
import { CategoriesManager } from "@/components/categories-manager";

async function WeightsLoader() {
    await connection();
    const userId = await requireUserId();
    const user = await db.user.findUnique({ where: { id: userId }, select: { weights: true } });
    return <WeightsForm initial={parseWeights(user?.weights)} />;
}

async function CategoriesLoader() {
    await connection();
    return <CategoriesManager categories={await getCategories()} />;
}

export default function SettingsPage() {
    return (
        <main className="mx-auto max-w-xl space-y-8 p-6">
            <header className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Ajustes</h1>
                <Link href="/" className="text-sm text-muted-foreground hover:underline">← Tablero</Link>
            </header>

            <section className="space-y-4">
                <h2 className="text-lg font-medium">Prioridad</h2>
                <p className="text-sm text-muted-foreground">
                    Define cuánto pesa cada criterio. Solo importan las proporciones entre ellos: subirlos
                    todos por igual no cambia el orden.
                </p>
                <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
                    <WeightsLoader />
                </Suspense>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-medium">Categorías</h2>
                <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
                    <CategoriesLoader />
                </Suspense>
            </section>
        </main>
    );
}