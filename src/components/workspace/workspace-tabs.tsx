
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, Archive } from "lucide-react";

type WorkspaceTabsProps = {
    activeContent: React.ReactNode;
    forgottenContent: React.ReactNode;
};

export function WorkspaceTabs({
    activeContent,
    forgottenContent,
}: WorkspaceTabsProps) {
    return (
        <Tabs defaultValue="active" className="w-full">
            <TabsList className="h-auto w-full justify-start gap-2 rounded-none bg-transparent p-0">
                <TabsTrigger
                    value="active"
                    className="rounded-t-xl rounded-b-none border border-transparent px-6 py-3 data-[state=active]:border-border data-[state=active]:border-b-background data-[state=active]:bg-background data-[state=active]:shadow-none"
                >
                    <LayoutDashboard className="mr-2 size-4" />
                    Tablero
                </TabsTrigger>

                <TabsTrigger
                    value="forgotten"
                    className="rounded-t-xl rounded-b-none border border-transparent px-6 py-3 data-[state=active]:border-border data-[state=active]:border-b-background data-[state=active]:bg-background data-[state=active]:shadow-none"
                >
                    <Archive className="mr-2 size-4" />
                    Olvidados
                </TabsTrigger>
            </TabsList>

            <div className="rounded-b-xl rounded-tr-xl border bg-background p-4 md:p-6">
                <TabsContent value="active" className="mt-0">
                    {activeContent}
                </TabsContent>

                <TabsContent value="forgotten" className="mt-0">
                    {forgottenContent}
                </TabsContent>
            </div>
        </Tabs>
    );
}
