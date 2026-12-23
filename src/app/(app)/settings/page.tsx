import { Suspense } from "react";
import { connection } from "next/server";
import { SlidersHorizontal, Tag } from "lucide-react";
import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";
import { getCategories } from "@/lib/items/queries";
import { parseWeights } from "@/lib/scoring/weights";
import { WeightsForm } from "@/components/weights-form";
import { CategoriesManager } from "@/components/categories-manager";
import { PageBackButton } from "@/components/page-back-button";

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

function SettingsCard({
    icon: Icon,
    title,
    description,
    children,
}: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <section className="space-y-5 rounded-xl border bg-background p-4 md:p-6">
            <header className="space-y-1">
                <div className="flex items-center gap-2">
                    <Icon className="size-4 text-muted-foreground" />
                    <h2 className="text-sm font-medium">{title}</h2>
                </div>
                {description && (
                    <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                )}
            </header>
            {children}
        </section>
    );
}

export default function SettingsPage() {
    return (
        <main className="mx-auto w-full max-w-7xl space-y-8 p-4 md:p-8">
            <header className="flex items-center gap-3">
                <PageBackButton />

                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                        Ajustes
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Personaliza cómo se prioriza y organiza tu espacio.
                    </p>
                </div>
            </header>

            <div className="grid items-start gap-6 lg:grid-cols-2">
                <SettingsCard
                    icon={SlidersHorizontal}
                    title="Prioridad"
                    description="Define cuánto pesa cada criterio. Solo importan las proporciones entre ellos: subirlos todos por igual no cambia el orden."
                >
                    <Suspense fallback={<p className="text-sm text-muted-foreground">Cargando…</p>}>
                        <WeightsLoader />
                    </Suspense>
                </SettingsCard>

                <SettingsCard
                    icon={Tag}
                    title="Categorías"
                    description="Agrupa tus ideas y proyectos con un color para reconocerlos de un vistazo."
                >
                    <Suspense fallback={<p className="text-sm text-muted-foreground">Cargando…</p>}>
                        <CategoriesLoader />
                    </Suspense>
                </SettingsCard>
            </div>
        </main>
    );
}