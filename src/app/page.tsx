import { Suspense } from "react";
import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import { QuickCapture } from "@/components/quick-capture";
import { ItemList } from "@/components/item-list";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">virtus</h1>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <Button variant="ghost" size="sm" type="submit">Salir</Button>
        </form>
      </header>

      <QuickCapture />

      <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
        <ItemList />
      </Suspense>
    </main>
  );
}