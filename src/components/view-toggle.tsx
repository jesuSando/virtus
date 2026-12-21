
"use client";

import { LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";

export type BoardView = "bento" | "list";

export function ViewToggle({
    view,
    setView,
}: {
    view: BoardView;
    setView: (v: BoardView) => void;
}) {
    return (
        <div
            role="group"
            aria-label="Vista del tablero"
            className="inline-flex items-center rounded-lg border bg-muted/50 p-1 gap-1"
        >
            <button
                type="button"
                onClick={() => setView("bento")}
                aria-pressed={view === "bento"}
                aria-label="Vista Bento"
                className={cn(
                    "flex items-center justify-center rounded-md p-2 transition-all",
                    view === "bento"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:cursor-pointer",
                )}
            >
                <LayoutGrid size={17} />
            </button>

            <button
                type="button"
                onClick={() => setView("list")}
                aria-pressed={view === "list"}
                aria-label="Vista de lista"
                className={cn(
                    "flex items-center justify-center rounded-md p-2 transition-all",
                    view === "list"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:cursor-pointer",
                )}
            >
                <List size={17} />
            </button>
        </div>
    );
}
