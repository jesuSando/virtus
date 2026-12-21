import { AppSidebar } from "@/components/app-sidebar";
import { AppNavbar } from "@/components/app-navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen">
            {/* <AppSidebar /> */}
            <div className="min-w-0 flex-1">
                <AppNavbar />
                {children}
            </div>
        </div>
    );
}