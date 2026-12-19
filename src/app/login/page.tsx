"use client";

import { useActionState, useState } from "react";
import { login } from "./actions";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/custom/floating-input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import * as Icons from "lucide-react";

export default function LoginPage() {
    const [error, action, pending] = useActionState(login, undefined);
    const [visible, setVisible] = useState(false);

    return (
        <main className="flex min-h-screen items-center justify-center p-4">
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
        </main>
    );
}