import Link from "next/link";
import { ArrowLeft, Compass, Grid2X2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
    title: "Página no encontrada",
};

export default function NotFound() {
    return (
        <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4">
            {/* Ambientación */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                    backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                    maskImage: "radial-gradient(ellipse at center, black, transparent 70%)",
                }}
            />

            <section className="relative flex w-full max-w-md flex-col items-center gap-8 rounded-2xl border bg-background/90 px-6 py-12 text-center shadow-sm backdrop-blur-sm">

                {/* Icono */}
                <div className="relative flex size-16 items-center justify-center rounded-2xl border bg-muted/50">
                    <Compass className="size-7 text-muted-foreground" />

                    <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border bg-background">
                        <span className="size-1.5 rounded-full bg-primary" />
                    </span>
                </div>

                {/* Mensaje */}
                <div className="space-y-3">
                    <p className="text-xs font-semibold tracking-[0.25em] text-muted-foreground">
                        ERROR 404
                    </p>

                    <h1 className="text-3xl font-semibold tracking-tight">
                        Te has perdido<span className="text-muted-foreground">.</span>
                    </h1>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                        Parece que esta dirección no lleva a ninguna parte.
                        Tus ideas y proyectos siguen a salvo en tu espacio.
                    </p>
                </div>

                {/* Separador */}
                <div className="h-px w-full bg-border" />

                {/* Navegación */}
                <div className="flex w-full flex-col gap-3">
                    <Button nativeButton={false} render={<Link href="/" />}>
                        <ArrowLeft className="size-4" />
                        Volver a mi espacio
                    </Button>

                    <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                        <Grid2X2 className="size-3" />
                        Siempre puedes volver a empezar.
                    </p>
                </div>
            </section>
        </main>
    );
}
