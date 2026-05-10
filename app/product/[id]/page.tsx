import Link from "next/link";
import { ArrowLeft, ShieldAlert, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import logoPng from "@/public/axtral-logo.png";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function ProductPage({ params }: { params: { id: string } }) {
    return (
        <main className="flex min-h-screen flex-col items-center pb-24">
            <header className="w-full h-16 border-b border-border flex items-center justify-between px-6 lg:px-12 bg-background/80 backdrop-blur-md sticky top-0 z-50">
                <div className="flex items-center space-x-4">
                    <Link href="/marketplace" className="text-muted-foreground hover:text-foreground transition p-2 -ml-2 rounded-md hover:bg-muted">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <Link href="/" className="flex items-center space-x-2">
                        <Image src={logoPng} alt="Axtral Logo" width={24} height={24} className="w-6 h-6 rounded-full" />
                        <span className="font-bold tracking-tight">Axtral</span>
                    </Link>
                </div>
                <div>
                    <ThemeToggle />
                </div>
            </header>

            <div className="w-full max-w-6xl mx-auto px-6 lg:px-12 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    {/* Galeria */}
                    <div className="flex flex-col space-y-4">
                        <div className="aspect-square w-full rounded-2xl overflow-hidden bg-muted border border-border">
                            <img 
                                src="https://images.unsplash.com/photo-1605651048601-523e4210e7b8?w=800&q=80" 
                                alt="Extrato de Juba de Leão - Foco" 
                                className="object-cover w-full h-full"
                            />
                        </div>
                    </div>

                    {/* Informações do Produto */}
                    <div className="flex flex-col">
                        <div className="mb-6">
                            <Link href="#" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition hover:underline">
                                Myco Labs
                            </Link>
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-4">Extrato de Juba de Leão - Foco</h1>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Uma tintura premium de extração dupla desenvolvida para apoiar a clareza cognitiva e o foco. Feito 100% de corpo de frutificação.
                            </p>
                        </div>

                        <div className="py-6 border-y border-border mb-6">
                            <div className="flex items-baseline justify-between mb-4">
                                <div className="flex items-baseline space-x-2">
                                    <span className="text-3xl font-extrabold">R$ 49,99</span>
                                    <span className="text-muted-foreground">/ mês</span>
                                </div>
                            </div>
                            
                            <ul className="space-y-3 mb-6 text-sm text-muted-foreground">
                                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-primary" /> Frete grátis em todas as assinaturas</li>
                                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-primary" /> Cancele ou pause a qualquer momento</li>
                                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-primary" /> Garantia de devolução em 30 dias</li>
                            </ul>

                            <button className="w-full h-12 rounded-lg bg-primary text-primary-foreground font-semibold shadow hover:bg-primary/90 transition active:scale-[0.98]">
                                Assinar Agora
                            </button>
                        </div>

                        {/* Aviso Legal de Compliance */}
                        <div className="bg-muted/50 border border-border rounded-lg p-5 flex items-start space-x-4">
                            <ShieldAlert className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                            <div className="text-xs text-muted-foreground leading-relaxed">
                                <strong className="text-foreground block mb-1">Aviso de Conformidade Legal</strong>
                                Este produto é um suplemento alimentar que contém cogumelos funcionais permitidos (Hericium erinaceus). Ele não contém psilocibina ou quaisquer substâncias controladas. Este produto não se destina a diagnosticar, tratar, curar ou prevenir qualquer doença. É necessário ter mais de 18 anos para comprar.
                            </div>
                        </div>

                        {/* Composição */}
                        <div className="mt-8">
                            <h3 className="font-semibold text-lg mb-3">Composição</h3>
                            <p className="text-sm text-muted-foreground">
                                Extrato orgânico do corpo de frutificação de Juba de Leão (Hericium erinaceus), água purificada, álcool de cana orgânico (20%).
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
