import { Suspense } from "react";
import { QuickCaptureLoader } from "@/components/quick-capture-loader";
import { QuickCapture } from "@/components/quick-capture";
import { ItemList } from "@/components/item-list";

export default function Home() {
  return (
    <main className="w-full min-h-[calc(100vh-4rem)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 md:p-6">

        <section>
          <Suspense fallback={<QuickCapture categories={[]} />}>
            <QuickCaptureLoader />
          </Suspense>
        </section>

        <section className="min-w-0">
          <Suspense fallback={
            <p className="text-sm text-muted-foreground">
              Cargando tablero...
            </p>
          }>
            <ItemList />
          </Suspense>
        </section>

      </div>
    </main>
  );
}