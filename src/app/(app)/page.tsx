
import { Suspense } from "react";
import { QuickCaptureLoader } from "@/components/quick-capture-loader";
import { QuickCapture } from "@/components/quick-capture";
import { ItemList } from "@/components/item-list";
import { WorkspaceTabs } from "@/components/workspace/workspace-tabs";
import { BoardStats } from "@/components/workspace/board-stats";
import { ForgottenList } from "@/components/workspace/forgotten-list";
import { CompletedList } from "@/components/workspace/completed-list";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-10 px-4 py-8 md:px-8 md:py-10">

      {/* Header */}
      <header className="space-y-7">

        {/* Marca */}
        <div className="flex items-end justify-between gap-4 border-b pb-5">
          <div className="space-y-1">
            <h1 className="text-5xl font-semibold tracking-[-0.06em] md:text-6xl">
              virtus<span className="text-primary">.</span>
            </h1>

            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Tu espacio personal
            </p>
          </div>

          <div className="shrink-0 pb-1">
            <Suspense fallback={<QuickCapture categories={[]} />}>
              <QuickCaptureLoader />
            </Suspense>
          </div>
        </div>

        {/* Introducción y estadísticas */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-xl font-medium tracking-tight">
              Mi espacio
            </h2>

            <p className="text-sm text-muted-foreground">
              Tus ideas, tus proyectos y tu propio ritmo.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="h-8 w-48 animate-pulse rounded bg-muted/60" />
            }
          >
            <BoardStats />
          </Suspense>
        </div>
      </header>

      {/* Tablero */}
      <section className="space-y-5">
        <WorkspaceTabs
          activeContent={
            <Suspense fallback={<p className="text-sm text-muted-foreground">Cargando tablero...</p>}>
              <ItemList />
            </Suspense>
          }
          completedContent={
            <Suspense fallback={<p className="text-sm text-muted-foreground">Cargando completados...</p>}>
              <CompletedList />
            </Suspense>
          }
          forgottenContent={
            <Suspense fallback={<p className="text-sm text-muted-foreground">Cargando olvidados...</p>}>
              <ForgottenList />
            </Suspense>
          }
        />
      </section>

    </main>
  );
}
