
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
import "./app-navbar.css";
import Image from "next/image";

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
        <header className="app-navbar sticky top-0 z-50 w-full border-b">
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-8">

                <Breadcrumb>
                    <BreadcrumbList className="gap-2">
                        <BreadcrumbItem>
                            <BreadcrumbLink
                                render={<Link href="/" />}
                                className="font-semibold tracking-tight text-white/90 hover:text-white"
                            >
                                <Image
                                    src="/logo-virtus.svg"
                                    alt="Virtus"
                                    width={96}
                                    height={28}
                                    priority
                                    unoptimized
                                    className="h-6 w-auto"
                                />
                            </BreadcrumbLink>
                        </BreadcrumbItem>

                        <BreadcrumbSeparator className="text-white/30" />

                        <BreadcrumbItem>
                            <BreadcrumbPage className="font-medium text-blue-200">
                                {currentPage}
                            </BreadcrumbPage>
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
                            className="text-slate-300 hover:bg-white/10 hover:text-white"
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
                            className="text-slate-300 hover:bg-white/10 hover:text-red-300"
                        >
                            <LogOut className="size-5" />
                        </Button>
                    </form>
                </div>
            </div>
        </header>
    );
}
