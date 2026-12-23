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
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 md:px-8">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Mi espacio
            </h1>
            <p className="text-sm text-muted-foreground">
              Tus ideas, tus proyectos y tu propio ritmo.
            </p>
          </div>

          <Suspense fallback={<div className="h-8 w-72 animate-pulse rounded-full bg-muted/60" />}>
            <BoardStats />
          </Suspense>
        </div>

        <div className="shrink-0">
          <Suspense fallback={<QuickCapture categories={[]} />}>
            <QuickCaptureLoader />
          </Suspense>
        </div>
      </header>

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
    </main>
  );
}