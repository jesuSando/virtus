
"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import {
    Select,
} from "@/components/ui/select";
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
};

function formatLocalDate(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function DatePickerField({ name, label }: Props) {
    const [date, setDate] = useState<Date>();

    return (
        <div className="space-y-2">
            <label className="text-sm font-medium">{label}</label>

            <Popover>
                <PopoverTrigger
                    render={
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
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
                            return day < today;
                        }}
                    />
                </PopoverContent>
            </Popover>

            <input
                type="hidden"
                name={name}
                value={date ? formatLocalDate(date) : ""}
            />
        </div>
    );
}
