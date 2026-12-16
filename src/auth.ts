import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { authConfig } from "./auth.config";

const schema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(raw) {
                const parsed = schema.safeParse(raw);
                if (!parsed.success) return null;

                const user = await db.user.findUnique({
                    where: { email: parsed.data.email.toLowerCase() },
                });
                if (!user) return null;

                const ok = await bcrypt.compare(parsed.data.password, user.passwordHash);
                return ok ? { id: user.id, email: user.email } : null;
            },
        }),
    ],
});