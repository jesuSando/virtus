import { Suspense } from "react";
import Link from "next/link";
import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import { QuickCapture } from "@/components/quick-capture";
import { QuickCaptureLoader } from "@/components/quick-capture-loader";
import { ItemList } from "@/components/item-list";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">virtus</h1>
        <div className="flex items-center gap-3">
          <Link href="/recover" className="text-sm text-muted-foreground hover:underline">
            Olvidados
          </Link>
          <Link href="/stats" className="text-sm text-muted-foreground hover:underline">
            Estadísticas
          </Link>
          <Link href="/settings" className="text-sm text-muted-foreground hover:underline">
            Ajustes
          </Link>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <Button variant="ghost" size="sm" type="submit">Salir</Button>
          </form>
        </div>

      </header>

      <Suspense fallback={<QuickCapture categories={[]} />}>
        <QuickCaptureLoader />
      </Suspense>

      <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
        <ItemList />
      </Suspense>
    </main>
  );
}