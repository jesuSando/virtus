
import { Suspense } from "react";
import { QuickCaptureLoader } from "@/components/quick-capture-loader";
import { QuickCapture } from "@/components/quick-capture";
import { ItemList } from "@/components/item-list";

export default function Home() {
  return (
    <main className="w-full min-h-[calc(100vh-4rem)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 p-4 md:p-8">

        <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">

            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Mi espacio.
            </h1>

            <p className="max-w-lg text-sm text-muted-foreground">
              Un lugar para organizar tus ideas, proyectos y todo aquello
              que quieres construir.
            </p>
          </div>

          <Suspense fallback={<QuickCapture categories={[]} />}>
            <QuickCaptureLoader />
          </Suspense>
        </section>

        <section className="min-w-0">
          <Suspense
            fallback={
              <p className="text-sm text-muted-foreground">
                Cargando tablero...
              </p>
            }
          >
            <ItemList />
          </Suspense>
        </section>

      </div>
    </main>
  );
}
