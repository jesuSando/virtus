import { AppSidebar } from "@/components/app-sidebar";
import { AppNavbar } from "@/components/custom/app-navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative flex min-h-screen overflow-hidden bg-background">

            <div
                aria-hidden
                className="pointer-events-none fixed inset-0 -z-0 bg-gradient-to-b from-transparent to-sky-100"
            />

            <div className="relative z-10 min-w-0 flex-1">
                <AppNavbar />
                {children}
            </div>
        </div>
    );
}