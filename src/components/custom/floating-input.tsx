
"use client";

import { useState, forwardRef } from "react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    showPasswordToggle?: boolean;
}

const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
    ({ className, label, type = "text", showPasswordToggle = true, ...props }, ref) => {
        const [visible, setVisible] = useState(false);

        const isPassword = type === "password";
        const inputType = isPassword && visible ? "text" : type;

        return (
            <div className="relative pt-3">
                <input
                    {...props}
                    ref={ref}
                    type={inputType}
                    placeholder=" "
                    className={cn(
                        "peer w-full rounded-md border border-input bg-background px-3 py-3 text-sm",
                        "focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0",
                        isPassword && showPasswordToggle && "pr-10",
                        className
                    )}
                />

                <label
                    htmlFor={props.id}
                    className="
                        pointer-events-none absolute left-3 top-3/5 -translate-y-1/2 rounded-full
                        text-sm text-muted-foreground transition-all duration-200
                        peer-focus:-top-0 peer-focus:translate-y-0
                        peer-[:not(:placeholder-shown)]:-top-0
                        peer-[:not(:placeholder-shown)]:translate-y-0
                        peer-focus:bg-background
                        peer-[:not(:placeholder-shown)]:bg-background
                        peer-focus:px-1
                        peer-[:not(:placeholder-shown)]:px-1
                    "
                >
                    {label}
                </label>

                {isPassword && showPasswordToggle && (
                    <button
                        type="button"
                        onClick={() => setVisible(!visible)}
                        className="absolute right-3 top-3/5 -translate-y-1/2 text-muted-foreground hover:text-foreground hover:cursor-pointer"
                        aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
                    >
                        {visible
                            ? <Icons.EyeOff size={20} />
                            : <Icons.Eye size={20} />
                        }
                    </button>
                )}
            </div>
        );
    }
);

FloatingInput.displayName = "FloatingInput";

export { FloatingInput };
