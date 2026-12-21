"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LINKS = [
    { href: "/", label: "Tablero" },
    { href: "/recover", label: "Olvidados" },
    { href: "/stats", label: "Estadísticas" },
    { href: "/settings", label: "Ajustes" },
];

export function AppSidebar() {
    const pathname = usePathname();

    return (
        <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r p-4 md:flex bg-[#ececec]">
            <p className="mb-6 text-2xl font-bold">virtus</p>

            <nav className="flex flex-1 flex-col gap-1">
                {LINKS.map((l) => {
                    const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                    return (
                        <Link
                            key={l.href}
                            href={l.href}
                            className={cn(
                                "rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted",
                                active && "bg-muted font-medium",
                            )}
                        >
                            {l.label}
                        </Link>
                    );
                })}
            </nav>

            <form action={logout}>
                <Button variant="ghost" size="sm" type="submit" className="w-full justify-start">
                    Cerrar sesión
                </Button>
            </form>
        </aside>
    );
}