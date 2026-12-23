"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PageBackButton() {
    const router = useRouter();

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/")}
            className="size-9 shrink-0 rounded-lg text-muted-foreground hover:text-foreground"
            aria-label="Volver al espacio"
        >
            <ArrowLeft className="size-4" />
        </Button>
    );
}