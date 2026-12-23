"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, Archive, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type TabValue = "active" | "forgotten" | "completed";

type WorkspaceTabsProps = {
    activeContent: React.ReactNode;
    forgottenContent: React.ReactNode;
    completedContent: React.ReactNode;
};

const TABS = [
    { value: "active", label: "Tablero", icon: LayoutDashboard },
    { value: "forgotten", label: "Olvidados", icon: Archive },
    { value: "completed", label: "Completados", icon: CheckCircle2 },
] as const;

const triggerClass =
    "flex-none rounded-t-xl rounded-b-none border border-transparent px-3 py-3 sm:px-6 " +
    "data-[state=active]:border-border data-[state=active]:border-b-background data-[state=active]:bg-background data-[state=active]:shadow-none " +
    "data-[active]:border-border data-[active]:border-b-background data-[active]:bg-background data-[active]:shadow-none";

export function WorkspaceTabs({
    activeContent,
    forgottenContent,
    completedContent,
}: WorkspaceTabsProps) {
    const [tab, setTab] = useState<TabValue>("active");

    return (
        <Tabs
            value={tab}
            onValueChange={(v) => setTab(v as TabValue)}
            className="w-full gap-0"
        >
            <TabsList className="h-auto w-full justify-start gap-1 rounded-none bg-transparent p-0 sm:gap-2">
                {TABS.map(({ value, label, icon: Icon }) => {
                    const isActive = tab === value;

                    return (
                        <TabsTrigger
                            key={value}
                            value={value}
                            aria-label={label}
                            className={triggerClass}
                        >
                            <Icon className="size-4 shrink-0" />

                            {/* En móvil el texto solo aparece en la tab activa; desde sm: siempre */}
                            <span
                                className={cn(
                                    "overflow-hidden whitespace-nowrap transition-all duration-200",
                                    isActive
                                        ? "ml-2 max-w-32 opacity-100"
                                        : "ml-0 max-w-0 opacity-0",
                                    "sm:ml-2 sm:max-w-none sm:opacity-100",
                                )}
                            >
                                {label}
                            </span>
                        </TabsTrigger>
                    );
                })}
            </TabsList>

            <div
                className={cn(
                    "-mt-px rounded-xl border bg-background p-4 md:p-6",
                    tab === "active" && "rounded-tl-none",
                    tab === "completed" && "rounded-tr-none",
                )}
            >
                <TabsContent value="active" className="mt-0">
                    {activeContent}
                </TabsContent>

                <TabsContent value="forgotten" className="mt-0">
                    {forgottenContent}
                </TabsContent>

                <TabsContent value="completed" className="mt-0">
                    {completedContent}
                </TabsContent>
            </div>
        </Tabs>
    );
}