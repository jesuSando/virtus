
"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { FilterCombobox } from "@/components/custom/filter-combobox";
import { ViewToggle, type BoardView } from "./view-toggle";

type BoardToolbarProps = {
    search: string;
    setSearch: (value: string) => void;
    minutes: string;
    setMinutes: (value: string) => void;
    onlyFit: boolean;
    setOnlyFit: (value: boolean) => void;
    activeCategory: string;
    setCategoryFilter: (value: string) => void;
    activeTag: string;
    setTagFilter: (value: string) => void;
    categories: { id: string; name: string }[];
    allTags: string[];
    available: number | null;
    view: BoardView;
    setView: (v: BoardView) => void;
};

export function BoardToolbar({
    search,
    setSearch,
    minutes,
    setMinutes,
    onlyFit,
    setOnlyFit,
    activeCategory,
    setCategoryFilter,
    activeTag,
    setTagFilter,
    categories,
    allTags,
    available,
    view,
    setView,
}: BoardToolbarProps) {
    const hasFilters = !!(
        minutes || activeCategory || activeTag || onlyFit
    );

    return (
        <div className="flex items-center gap-2">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Buscar elementos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                />
            </div>

            <Popover>
                <PopoverTrigger
                    render={
                        <Button
                            variant="outline"
                            size="icon"
                            className="relative shrink-0"
                        >
                            <SlidersHorizontal />
                            {hasFilters && (
                                <span className="absolute right-1 top-1 size-2 rounded-full bg-primary" />
                            )}
                        </Button>
                    }
                />

                <PopoverContent align="end" className="w-72">
                    <div className="flex items-center justify-between mb-4">
                        <span className="font-medium text-sm">Filtros</span>

                        {hasFilters && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    setMinutes("");
                                    setCategoryFilter("");
                                    setTagFilter("");
                                    setOnlyFit(false);
                                }}
                            >
                                <X className="size-3" />
                                Limpiar
                            </Button>
                        )}
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label htmlFor="minutes" className="text-sm text-muted-foreground">
                                Tiempo disponible
                            </label>
                            <Input
                                id="minutes"
                                type="number"
                                min={1}
                                placeholder="Minutos"
                                value={minutes}
                                onChange={(e) => setMinutes(e.target.value)}
                            />
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <label htmlFor="onlyFit" className="text-sm">
                                Ocultar lo que no cabe
                            </label>
                            <Switch
                                id="onlyFit"
                                checked={onlyFit}
                                disabled={!available}
                                onCheckedChange={setOnlyFit}
                            />
                        </div>

                        {categories.length > 0 && (
                            <FilterCombobox
                                label="Categoría"
                                placeholder="Todas las categorías"
                                emptyLabel="Todas las categorías"
                                options={categories.map((c) => ({
                                    value: c.id,
                                    label: c.name,
                                }))}
                                value={activeCategory}
                                onValueChange={setCategoryFilter}
                            />
                        )}

                        {allTags.length > 0 && (
                            <FilterCombobox
                                label="Etiqueta"
                                placeholder="Todas las etiquetas"
                                emptyLabel="Todas las etiquetas"
                                options={allTags.map((tag) => ({
                                    value: tag,
                                    label: `#${tag}`,
                                }))}
                                value={activeTag}
                                onValueChange={setTagFilter}
                            />
                        )}
                    </div>
                </PopoverContent>
            </Popover>
            <ViewToggle view={view} setView={setView} />
        </div>
    );
}
