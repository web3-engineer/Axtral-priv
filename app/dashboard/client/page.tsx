import { Package, MoreHorizontal, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function ClientDashboard() {
    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Minhas Assinaturas</h1>
                <p className="text-muted-foreground">Gerencie suas entregas mensais de microdosagem.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Cartão de Assinatura Ativa */}
                <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden relative">
                    <div className="absolute top-4 right-4 bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-semibold px-2 py-1 rounded-md flex items-center">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Ativo
                    </div>
                    <div className="p-6">
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4">
                            <Package className="w-6 h-6 text-foreground" />
                        </div>
                        <h3 className="font-semibold text-lg leading-none tracking-tight mb-1">Foco Juba de Leão</h3>
                        <p className="text-sm text-muted-foreground mb-4">Myco Labs</p>
                        
                        <div className="flex items-baseline mb-4">
                            <span className="text-2xl font-bold">R$ 49,99</span>
                            <span className="text-sm text-muted-foreground ml-1">/ mês</span>
                        </div>

                        <div className="space-y-2 mb-6 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Próxima entrega</span>
                                <span className="font-medium">15 Out, 2026</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Status</span>
                                <span className="font-medium">Preparando</span>
                            </div>
                        </div>

                        <div className="flex space-x-2">
                            <button className="flex-1 h-9 rounded-md bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition">
                                Gerenciar
                            </button>
                            <button className="w-9 h-9 flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent text-muted-foreground">
                                <MoreHorizontal className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Estado Vazio / Adicionar Novo */}
                <Link href="/marketplace" className="rounded-xl border border-dashed border-border flex flex-col items-center justify-center text-center p-6 text-muted-foreground hover:bg-muted/30 hover:border-foreground/30 transition cursor-pointer min-h-[320px]">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
                        <Package className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <h3 className="font-medium text-foreground mb-1">Adicionar Assinatura</h3>
                    <p className="text-sm text-muted-foreground">Navegue no marketplace por mais produtos.</p>
                </Link>
            </div>
        </div>
    );
}
