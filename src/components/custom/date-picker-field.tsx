"use client";

import { useState } from "react";
import { CalendarDays, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

type Props = {
    name: string;
    label: string;
    defaultValue?: string; // yyyy-mm-dd
};

function formatLocalDate(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function parseLocalDate(value?: string) {
    if (!value) return undefined;
    const [y, m, d] = value.slice(0, 10).split("-").map(Number);
    if (!y || !m || !d) return undefined;
    return new Date(y, m - 1, d);
}

export function DatePickerField({ name, label, defaultValue }: Props) {
    const initial = parseLocalDate(defaultValue);
    const [date, setDate] = useState<Date | undefined>(initial);

    return (
        <div className="space-y-2">
            <label className="text-sm font-medium">{label}</label>

            <div className="flex gap-2">
                <Popover>
                    <PopoverTrigger
                        render={
                            <Button
                                type="button"
                                variant="outline"
                                className="flex-1 justify-start text-left font-normal"
                            />
                        }
                    >
                        <CalendarDays className="mr-2 h-4 w-4" />

                        {date
                            ? date.toLocaleDateString("es-CL")
                            : "Seleccionar fecha"}
                    </PopoverTrigger>

                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            disabled={(day) => {
                                const today = new Date();
                                today.setHours(0, 0, 0, 0);
                                if (initial && day.getTime() === initial.getTime()) return false;
                                return day < today;
                            }}
                        />
                    </PopoverContent>
                </Popover>

                {date && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Quitar fecha"
                        onClick={() => setDate(undefined)}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>

            <input
                type="hidden"
                name={name}
                value={date ? formatLocalDate(date) : ""}
            />
        </div>
    );
}