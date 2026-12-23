
"use client";

import { useActionState } from "react";
import { LayoutDashboard } from "lucide-react";
import { login } from "./actions";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/custom/floating-input";
import { NoteCard, type Note } from "@/components/custom/note-card";
import GridMotion from "@/components/GridMotion";
import { cn } from "@/lib/utils";

const NOTES: Note[] = [
    { title: "Aprender Rust", tag: "Aprendizaje", tone: "card", progress: 15 },
    { title: "Rediseñar mi portafolio", tag: "Desarrollo", tone: "primary", progress: 60 },
    { title: "Leer 12 libros este año", tag: "Personal", tone: "muted", progress: 25 },
    { title: "App de recetas", tag: "Desarrollo", tone: "accent" },
    { title: "Curso de fotografía", tag: "Aprendizaje", tone: "card", progress: 80 },
    { title: "Automatizar mis finanzas", tag: "Personal", tone: "muted", progress: 40 },
    { title: "Escribir un blog", tag: "Creatividad", tone: "primary" },
    { title: "Huerto en el balcón", tag: "Personal", tone: "accent", progress: 10 },
    { title: "Aprender a tocar guitarra", tag: "Aprendizaje", tone: "card" },
    { title: "Plugin para mi editor", tag: "Desarrollo", tone: "primary", progress: 70 },
];

const ITEMS = Array.from({ length: 28 }, (_, i) => (
    <NoteCard key={i} {...NOTES[i % NOTES.length]} />
));

export default function LoginPage() {
    const [error, action, pending] = useActionState(login, undefined);

    return (
        <main className="min-h-screen bg-background lg:grid lg:grid-cols-2">

            {/* Panel visual */}
            <section className="relative hidden min-h-screen overflow-hidden bg-slate-950 lg:flex lg:flex-col lg:justify-between">

                {/* Fondo animado */}
                <div aria-hidden className="pointer-events-none absolute inset-0 opacity-55">
                    <GridMotion items={ITEMS} />
                </div>

                {/* Capa para controlar contraste */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-950/50 via-slate-950/30 to-indigo-950/70" />

                {/* Contenido */}
                <div className="relative z-10 flex flex-1 flex-col justify-between p-10 xl:p-14">

                    <div className="flex items-center gap-3">
                        <span className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                            <LayoutDashboard className="size-5 text-blue-300" />
                        </span>

                        <span className="text-xl font-semibold tracking-tight text-white">
                            virtus<span className="text-blue-400">.</span>
                        </span>
                    </div>

                    <div className="max-w-lg space-y-5">
                        <div className="space-y-3">
                            <span className="text-xs font-medium uppercase tracking-[0.2em] text-blue-300">
                                Tu espacio personal
                            </span>

                            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white xl:text-5xl">
                                Tus ideas merecen un espacio.
                            </h2>
                        </div>

                        <p className="max-w-md text-base leading-relaxed text-slate-300">
                            Organiza tus proyectos, explora tus intereses
                            y avanza a tu propio ritmo. Sin presiones,
                            sin perder de vista lo que te importa.
                        </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-5">
                        <span className="text-xs text-slate-400">
                            Ideas · Proyectos · Aprendizaje
                        </span>

                        <span className="text-xs text-slate-500">
                            Tu propio ritmo.
                        </span>
                    </div>
                </div>
            </section>

            {/* Panel de acceso */}
            <section className="flex min-h-screen flex-col items-center justify-center px-6 py-12">

                <div className="w-full max-w-sm space-y-8">

                    {/* Marca móvil */}
                    <div className="flex items-center gap-3 lg:hidden">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                            <LayoutDashboard className="size-5 text-primary" />
                        </span>

                        <span className="text-xl font-semibold tracking-tight">
                            virtus<span className="text-muted-foreground">.</span>
                        </span>
                    </div>

                    <header className="space-y-2">
                        <h1 className="text-3xl font-semibold tracking-tight">
                            Bienvenido de nuevo.
                        </h1>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Ingresa para continuar donde lo dejaste.
                        </p>
                    </header>

                    <form
                        action={action}
                        className={cn("space-y-5", pending && "opacity-70")}
                    >
                        <div className="space-y-4">
                            <FloatingInput
                                id="email"
                                name="email"
                                label="Email"
                                type="email"
                                required
                                autoComplete="email"
                            />

                            <FloatingInput
                                id="password"
                                name="password"
                                label="Contraseña"
                                type="password"
                                required
                                autoComplete="current-password"
                            />
                        </div>

                        {error && (
                            <p
                                role="alert"
                                className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
                            >
                                {error}
                            </p>
                        )}

                        <Button
                            type="submit"
                            className="h-10 w-full"
                            disabled={pending}
                        >
                            {pending ? "Entrando…" : "Entrar"}
                        </Button>
                    </form>

                    <p className="text-center text-xs text-muted-foreground">
                        Tus ideas, tus proyectos, tu propio ritmo.
                    </p>
                </div>
            </section>
        </main>
    );
}
