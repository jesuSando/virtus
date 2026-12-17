import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";
import { parseWeights } from "@/lib/scoring/weights";
import { WeightsForm } from "@/components/weights-form";
import { Button } from "@/components/ui/button";
import { signOut } from "@/auth";

async function Loader() {
    await connection();
    const userId = await requireUserId();
    const user = await db.user.findUnique({ where: { id: userId }, select: { weights: true } });
    return <WeightsForm initial={parseWeights(user?.weights)} />;
}

export default function SettingsPage() {
    return (
        <main className="mx-auto max-w-xl space-y-6 p-6">
            <header className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Ajustes</h1>
                <Link href="/" className="text-sm text-muted-foreground hover:underline">← Tablero</Link>
                <div className="flex items-center gap-3">
                    <Link href="/settings" className="text-sm text-muted-foreground hover:underline">
                        Ajustes
                    </Link>
                    <form
                        action={async () => {
                            "use server";
                            await signOut({ redirectTo: "/login" });
                        }}
                    >
                        <Button variant="ghost" size="sm" type="submit">Salir</Button>
                    </form>
                </div>
            </header>

            <p className="text-sm text-muted-foreground">
                Define cuánto pesa cada criterio en la prioridad. Solo importan las proporciones entre
                ellos: subirlos todos por igual no cambia el orden.
            </p>

            <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
                <Loader />
            </Suspense>
        </main>
    );
}