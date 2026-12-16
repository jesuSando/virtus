import { getRankedItems } from "@/lib/items/queries";
import { ItemRow } from "./item-row";

export async function ItemList() {
    const items = await getRankedItems();

    if (items.length === 0) {
        return <p className="text-muted-foreground">Aún no hay nada. Cuando quieras, anota una idea.</p>;
    }

    return (
        <ul className="space-y-2">
            {items.map((i) => (
                <ItemRow
                    key={i.id}
                    item={{
                        id: i.id,
                        title: i.title,
                        kind: i.kind,
                        status: i.status,
                        score: i.score,
                        overBudget: i.overBudget,
                    }}
                />
            ))}
        </ul>
    );
}