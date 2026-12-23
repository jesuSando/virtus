"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings, LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

const ROUTES: Record<string, string> = {
    "/": "Mi tablero",
    "/recover": "Olvidados",
    "/stats": "Estadísticas",
    "/settings": "Ajustes",
};

export function AppNavbar() {
    const pathname = usePathname();
    const currentPage = ROUTES[pathname] ?? "Virtus";

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 md:px-8">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink render={<Link href="/" />}>
                                Virtus
                            </BreadcrumbLink>
                        </BreadcrumbItem>

                        <BreadcrumbSeparator />

                        <BreadcrumbItem>
                            <BreadcrumbPage>{currentPage}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                <div className="flex items-center gap-1">
                    {pathname !== "/settings" && (
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Ajustes"
                            nativeButton={false}
                            render={<Link href="/settings" />}
                        >
                            <Settings className="size-5" />
                        </Button>
                    )}

                    <form action={logout}>
                        <Button
                            variant="ghost"
                            size="icon"
                            type="submit"
                            aria-label="Cerrar sesión"
                            className="text-muted-foreground hover:text-destructive"
                        >
                            <LogOut className="size-5" />
                        </Button>
                    </form>
                </div>
            </div>
        </header>
    );
}