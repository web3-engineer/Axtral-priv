import Link from "next/link";
import { User, Package, Settings, LogOut, LayoutDashboard } from "lucide-react";
import Image from "next/image";
import logoPng from "@/public/axtral-logo.png";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col bg-muted/20">
            <header className="w-full h-16 border-b border-border bg-background flex items-center justify-between px-6 z-10">
                <Link href="/" className="flex items-center space-x-2">
                    <Image src={logoPng} alt="Axtral Logo" width={24} height={24} className="w-6 h-6 rounded-full" />
                    <span className="text-xl font-bold tracking-tight">Axtral</span>
                </Link>
                <div className="flex items-center space-x-4">
                    <ThemeToggle />
                    <span className="text-sm text-muted-foreground hidden sm:inline-block">Bem-vindo</span>
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        <User className="w-4 h-4" />
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                <aside className="w-64 border-r border-border bg-background hidden md:flex flex-col">
                    <nav className="flex-1 p-4 space-y-1">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 mt-2 px-2">Navegação</div>
                        <Link href="/dashboard/client" className="flex items-center space-x-3 px-3 py-2 rounded-md bg-muted text-foreground font-medium">
                            <LayoutDashboard className="w-4 h-4" />
                            <span>Minhas Assinaturas</span>
                        </Link>
                        <Link href="/marketplace" className="flex items-center space-x-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50 hover:text-foreground transition font-medium">
                            <Package className="w-4 h-4" />
                            <span>Explorar Produtos</span>
                        </Link>
                        <Link href="/dashboard/client/settings" className="flex items-center space-x-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50 hover:text-foreground transition font-medium">
                            <Settings className="w-4 h-4" />
                            <span>Configurações</span>
                        </Link>
                    </nav>
                    <div className="p-4 border-t border-border">
                        <button className="flex w-full items-center space-x-3 px-3 py-2 rounded-md text-destructive hover:bg-destructive/10 transition font-medium">
                            <LogOut className="w-4 h-4" />
                            <span>Sair</span>
                        </button>
                    </div>
                </aside>
                
                <main className="flex-1 overflow-y-auto p-6 lg:p-10">
                    {children}
                </main>
            </div>
        </div>
    );
}
