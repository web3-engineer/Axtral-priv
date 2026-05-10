import Link from "next/link";
import { ShieldCheck, FileText, AlertTriangle } from "lucide-react";
import Image from "next/image";
import logoPng from "@/public/axtral-logo.png";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function CompliancePage() {
    return (
        <main className="flex min-h-screen flex-col items-center bg-muted/20">
            <header className="w-full h-16 border-b border-border flex items-center justify-between px-6 lg:px-12 bg-background/80 backdrop-blur-md sticky top-0 z-50">
                <Link href="/" className="flex items-center space-x-2">
                    <Image src={logoPng} alt="Axtral Logo" width={24} height={24} className="w-6 h-6 rounded-full" />
                    <span className="text-xl font-bold tracking-tight">Axtral</span>
                </Link>
                <div className="flex items-center space-x-4">
                    <ThemeToggle />
                    <Link href="/marketplace" className="text-sm font-medium hover:text-foreground transition">Voltar ao Marketplace</Link>
                </div>
            </header>

            <div className="w-full max-w-4xl mx-auto px-6 py-16">
                <div className="text-center mb-12">
                    <ShieldCheck className="w-16 h-16 text-primary mx-auto mb-6" />
                    <h1 className="text-4xl font-extrabold tracking-tight mb-4">Conformidade e Legalidade</h1>
                    <p className="text-xl text-muted-foreground">
                        Nosso compromisso com a segurança, legalidade e transparência.
                    </p>
                </div>

                <div className="space-y-8 bg-background border border-border rounded-xl p-8 shadow-sm">
                    <section>
                        <h2 className="text-2xl font-bold mb-4 flex items-center"><FileText className="w-6 h-6 mr-3 text-muted-foreground" /> Apenas Ingredientes Permitidos</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                            Axtral é um marketplace exclusivamente para cogumelos funcionais legais e não psicoativos, como Juba de Leão (Hericium erinaceus), Reishi (Ganoderma lucidum), Cordyceps (Cordyceps militaris) e Cauda de Peru (Trametes versicolor).
                        </p>
                        <div className="bg-destructive/10 border border-destructive/20 text-destructive-foreground p-4 rounded-lg flex items-start">
                            <AlertTriangle className="w-5 h-5 mr-3 shrink-0 mt-0.5 text-destructive" />
                            <p className="text-sm font-medium text-destructive">
                                Proibimos estritamente a listagem, venda ou promoção de quaisquer produtos contendo psilocibina, psilocina, muscimol ou quaisquer outras substâncias regulamentadas ou classificadas como controladas pelas leis locais ou internacionais.
                            </p>
                        </div>
                    </section>

                    <section className="pt-6 border-t border-border">
                        <h2 className="text-2xl font-bold mb-4">Sem Alegações Médicas</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Os produtos listados na Axtral são vendidos como suplementos alimentares. Eles não se destinam a diagnosticar, tratar, curar ou prevenir qualquer doença. Os vendedores são estritamente proibidos de fazer alegações médicas como &quot;cura a ansiedade&quot;, &quot;trata a depressão&quot; ou &quot;substitui medicamentos&quot;. 
                        </p>
                        <p className="text-muted-foreground leading-relaxed mt-4">
                            Todas as descrições dos produtos devem ser factuais, detalhando apenas a composição e os benefícios nutricionais/suplementares padrão.
                        </p>
                    </section>

                    <section className="pt-6 border-t border-border">
                        <h2 className="text-2xl font-bold mb-4">Verificação de Idade</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Para garantir a distribuição responsável de suplementos alimentares, a Axtral exige que todos os compradores verifiquem ter pelo menos 18 anos de idade durante o checkout e processos de cadastro.
                        </p>
                    </section>

                    <section className="pt-6 border-t border-border">
                        <h2 className="text-2xl font-bold mb-4">Vistoria de Produtores</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Todo produtor na Axtral é verificado manualmente por nossa equipe administrativa. Nós analisamos as credenciais comerciais, as composições dos produtos e os materiais de marketing antes de conceder aprovação para venda em nossa plataforma. Produtos que violarem nossos termos de conformidade são suspensos imediatamente.
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
}
