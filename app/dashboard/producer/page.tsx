import { Users, DollarSign, Package, Activity } from "lucide-react";

export default function ProducerDashboard() {
    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Painel do Produtor</h1>
                <p className="text-muted-foreground">Visão geral do desempenho do seu negócio.</p>
            </div>

            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {/* Cartão de Métrica */}
                <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Receita Total</h3>
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="text-2xl font-bold">R$ 4.231,89</div>
                    <p className="text-xs text-muted-foreground mt-1">+20.1% em relação ao mês passado</p>
                </div>
                <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Assinaturas Ativas</h3>
                        <Users className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="text-2xl font-bold">+2350</div>
                    <p className="text-xs text-muted-foreground mt-1">+180 novas esta semana</p>
                </div>
                <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Pedidos Pendentes</h3>
                        <Package className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground mt-1">Requer envio</p>
                </div>
                <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Produtos Ativos</h3>
                        <Activity className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="text-2xl font-bold">4</div>
                    <p className="text-xs text-muted-foreground mt-1">Todos em conformidade</p>
                </div>
            </div>

            <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm">
                <div className="p-6 pb-4 border-b border-border">
                    <h3 className="font-semibold text-lg">Pedidos Recentes</h3>
                    <p className="text-sm text-muted-foreground">Seus envios recentes para despachar.</p>
                </div>
                <div className="p-0">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground bg-muted/50 uppercase border-b border-border">
                            <tr>
                                <th className="px-6 py-3 font-medium">ID do Pedido</th>
                                <th className="px-6 py-3 font-medium">Produto</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Valor</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            <tr className="hover:bg-muted/30 transition">
                                <td className="px-6 py-4 font-mono text-xs">#ORD-0921</td>
                                <td className="px-6 py-4 font-medium">Extrato de Juba de Leão</td>
                                <td className="px-6 py-4">
                                    <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-1 rounded-md text-xs font-semibold">Pendente</span>
                                </td>
                                <td className="px-6 py-4 font-medium">R$ 49,99</td>
                            </tr>
                            <tr className="hover:bg-muted/30 transition">
                                <td className="px-6 py-4 font-mono text-xs">#ORD-0920</td>
                                <td className="px-6 py-4 font-medium">Energia Cordyceps</td>
                                <td className="px-6 py-4">
                                    <span className="bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-md text-xs font-semibold">Enviado</span>
                                </td>
                                <td className="px-6 py-4 font-medium">R$ 39,99</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
