"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";

export async function login(_prev: string | undefined, formData: FormData) {
    try {
        await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirectTo: "/",
        });
    } catch (e) {
        if (e instanceof AuthError) return "Email o contraseña incorrectos";
        throw e; // necesario: el redirect de éxito se propaga como excepción
    }
}