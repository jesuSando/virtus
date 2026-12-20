import { Suspense } from "react";
import Link from "next/link";
import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import { QuickCapture } from "@/components/quick-capture";
import { QuickCaptureLoader } from "@/components/quick-capture-loader";
import { ItemList } from "@/components/item-list";

// export default function Home() {
//   return (
//     <main className="flex min-h-screen w-full gap-4 p-4 justify-between flex-col">
//       <header className="flex items-center justify-between">
//         <h1 className="text-2xl font-semibold">virtus</h1>
//         <div className="flex items-center gap-3">
//           <Link href="/recover" className="text-sm text-muted-foreground hover:underline">
//             Olvidados
//           </Link>
//           <Link href="/stats" className="text-sm text-muted-foreground hover:underline">
//             Estadísticas
//           </Link>
//           <Link href="/settings" className="text-sm text-muted-foreground hover:underline">
//             Ajustes
//           </Link>
//           <form
//             action={async () => {
//               "use server";
//               await signOut({ redirectTo: "/login" });
//             }}
//           >
//             <Button variant="ghost" size="sm" type="submit">Salir</Button>
//           </form>
//         </div>

//       </header>
//       <section className="w-full gap-4 justify-between flex-row">
//         <Suspense fallback={<QuickCapture categories={[]} />}>
//           <QuickCaptureLoader />
//         </Suspense>

//         <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
//           <ItemList />
//         </Suspense>
//       </section>
//     </main>
//   );
// }

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col gap-4 p-4">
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

      <section className="flex w-full flex-1 gap-4">
        <div className="w-1/3">
          <Suspense fallback={<QuickCapture categories={[]} />}>
            <QuickCaptureLoader />
          </Suspense>
        </div>

        <div className="flex-2">
          <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
            <ItemList />
          </Suspense>
        </div>
      </section>
    </main>
  );
}