import type { NextAuthConfig } from "next-auth";

export const authConfig = {
    pages: { signIn: "/login" },
    session: { strategy: "jwt" },
    providers: [],
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            if (nextUrl.pathname.startsWith("/login")) {
                return isLoggedIn ? Response.redirect(new URL("/", nextUrl)) : true;
            }
            return isLoggedIn;
        },
        jwt({ token, user }) {
            if (user) token.id = user.id;
            return token;
        },
        session({ session, token }) {
            if (token.id) session.user.id = token.id as string;
            return session;
        },
    },
} satisfies NextAuthConfig;