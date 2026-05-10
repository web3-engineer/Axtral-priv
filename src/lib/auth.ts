import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Mock Login",
            credentials: {
                username: { label: "Username", type: "text", placeholder: "demo" },
                password: { label: "Password", type: "password", placeholder: "demo" }
            },
            async authorize(credentials) {
                // Mock user
                return {
                    id: "mock-user-1",
                    name: "Demo User",
                    email: "demo@axtral.com",
                    image: "https://i.pravatar.cc/150?u=demo",
                    role: "PRODUCER"
                };
            }
        })
    ],
    session: { strategy: "jwt" },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.email = user.email;
                // @ts-ignore
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token }) {
            if (session?.user) {
                session.user.name = "Demo User";
                session.user.email = "demo@axtral.com";
                // @ts-ignore
                session.user.role = token.role || "PRODUCER";
            }
            return session;
        }
    },
    secret: "mock-secret-for-vercel-deploy",
};