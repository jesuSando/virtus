import { Check, ChevronsUpDown } from "lucide-react";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useState } from "react";


type FilterOption = {
    value: string;
    label: string;
};

export function FilterCombobox({
    label,
    placeholder,
    emptyLabel,
    options,
    value,
    onValueChange,
}: {
    label: string;
    placeholder: string;
    emptyLabel: string;
    options: FilterOption[];
    value: string;
    onValueChange: (value: string) => void;
}) {
    const [open, setOpen] = useState(false);

    const selected = options.find((option) => option.value === value);

    return (
        <div className="space-y-1.5">
            <label className="text-sm text-muted-foreground">
                {label}
            </label>

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger
                    render={
                        <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={open}
                            className="w-full justify-between font-normal"
                        >
                            <span className="truncate">
                                {selected?.label ?? placeholder}
                            </span>

                            <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
                        </Button>
                    }
                />

                <PopoverContent
                    align="start"
                    className="w-[var(--anchor-width)] p-0"
                >
                    <Command>
                        <CommandInput placeholder={`Buscar ${label.toLowerCase()}...`} />

                        <CommandList>
                            <CommandEmpty>
                                No se encontraron resultados.
                            </CommandEmpty>

                            <CommandGroup>
                                <CommandItem
                                    value="__clear__"
                                    onSelect={() => {
                                        onValueChange("");
                                        setOpen(false);
                                    }}
                                >
                                    <Check
                                        className={`mr-2 size-4 ${!value ? "opacity-100" : "opacity-0"
                                            }`}
                                    />
                                    {emptyLabel}
                                </CommandItem>

                                {options.map((option) => (
                                    <CommandItem
                                        key={option.value}
                                        value={option.label}
                                        onSelect={() => {
                                            onValueChange(
                                                option.value === value
                                                    ? ""
                                                    : option.value
                                            );
                                            setOpen(false);
                                        }}
                                    >
                                        <Check
                                            className={`mr-2 size-4 ${value === option.value
                                                ? "opacity-100"
                                                : "opacity-0"
                                                }`}
                                        />
                                        {option.label}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
}