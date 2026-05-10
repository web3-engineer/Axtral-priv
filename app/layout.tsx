import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";

import { cn } from "@/lib/utils";
import AuthProvider from "@/src/providers/SessionProvider";
import { ThemeProvider } from "./providers";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = { themeColor: "#000000" };

export const metadata: Metadata = {
    title: "Axtral - Mushroom Microdosing Subscriptions",
    description: "Premium SaaS marketplace for legal functional mushroom microdosing.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={cn(
                    "min-h-screen bg-background font-sans antialiased",
                    inter.className
                )}
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                    disableTransitionOnChange
                >
                    <AuthProvider>
                        <div className="relative flex min-h-screen flex-col">
                            {children}
                        </div>
                    </AuthProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}