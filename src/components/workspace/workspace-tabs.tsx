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

const triggerClass =
    "rounded-t-xl rounded-b-none border border-transparent px-6 py-3 " +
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
            <TabsList className="h-auto w-full justify-start gap-2 rounded-none bg-transparent p-0">
                <TabsTrigger value="active" className={triggerClass}>
                    <LayoutDashboard className="mr-2 size-4" />
                    Tablero
                </TabsTrigger>

                <TabsTrigger value="forgotten" className={triggerClass}>
                    <Archive className="mr-2 size-4" />
                    Olvidados
                </TabsTrigger>

                <TabsTrigger value="completed" className={triggerClass}>
                    <CheckCircle2 className="mr-2 size-4" />
                    Completados
                </TabsTrigger>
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