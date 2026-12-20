
"use client";

import { useState } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

type Props = {
    name: string;
    label: string;
};

export function DurationPicker({ name, label }: Props) {
    const [hours, setHours] = useState("0");
    const [minutes, setMinutes] = useState("0");

    const total = Number(hours) * 60 + Number(minutes);

    return (
        <div className="space-y-2">
            <label className="text-sm font-medium">{label}</label>

            <div className="flex items-center gap-2">
                <Select value={hours} onValueChange={(v) => setHours(v ?? "0")}>
                    <SelectTrigger className="flex-1">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {Array.from({ length: 25 }, (_, i) => (
                            <SelectItem key={i} value={String(i)}>
                                {String(i).padStart(2, "0")} h
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <span className="text-muted-foreground">:</span>

                <Select value={minutes} onValueChange={(v) => setMinutes(v ?? "0")}>
                    <SelectTrigger className="flex-1">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {Array.from({ length: 60 }, (_, i) => (
                            <SelectItem key={i} value={String(i)}>
                                {String(i).padStart(2, "0")} min
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <input
                type="hidden"
                name={name}
                value={total > 0 ? total : ""}
            />
        </div>
    );
}
