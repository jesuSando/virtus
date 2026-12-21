import { connection } from "next/server";
import { getCategories, getRankedItems } from "@/lib/items/queries";
import { assignTiers } from "@/lib/scoring/score";
import { toView } from "@/lib/items/to-view";
import { BentoBoard } from "./bento-board";

export async function ItemList() {
    await connection();

    const [ranked, categories] = await Promise.all([
        getRankedItems(),
        getCategories(),
    ]);

    const open = ranked.filter((i) => i.status !== "completed");
    const tiers = assignTiers(open);

    if (open.length === 0) {
        return (
            <div className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                <p className="text-sm font-medium">Tu tablero está vacío.</p>
                <p className="text-sm text-muted-foreground">Cuando quieras, anota una idea.</p>
            </div>
        );
    }

    return (
        <BentoBoard
            items={open.map((i) => toView(i, tiers.get(i.id) ?? "normal"))}
            categories={categories}
        />
    );
}