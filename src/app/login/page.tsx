"use client";

import { useActionState } from "react";
import { login } from "./actions";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/custom/floating-input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import BentoBackground from "@/components/custom/bento-background";

export default function LoginPage() {
    const [error, action, pending] = useActionState(login, undefined);

    const blocks = [
        { x: 1, y: 1, w: 2, h: 2, color: "#4ecdc4" },
        { x: 3, y: 1, w: 1, h: 1, color: "#e4c1f9" },
        { x: 4, y: 1, w: 2, h: 2, color: "#f694c1" },
        { x: 3, y: 2, w: 1, h: 1, color: "#ede7b1" },
        { x: 1, y: 3, w: 1, h: 2, color: "#f28482" },
        { x: 2, y: 3, w: 2, h: 1, color: "#a9def9" },
        { x: 4, y: 3, w: 2, h: 1, color: "#a8dadc" },
        { x: 2, y: 4, w: 2, h: 1, color: "#9b5de5" },
    ];

    return (
        <main className="flex min-h-screen w-full p-4">
            <section className="flex-1 align-center justify-center hidden md:flex">
                <BentoBackground blocks={blocks} />
            </section>
            <section className="flex-1 flex justify-center items-center">
                <Card className="w-full max-w-sm">
                    <CardHeader>
                        <CardTitle className="text-2xl">virtus</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form action={action} className="space-y-4">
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

                            {error && <p className="text-sm text-destructive">{error}</p>}
                            <Button type="submit" className="w-full" disabled={pending}>
                                {pending ? "Entrando…" : "Entrar"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </section>


        </main>
    );
}