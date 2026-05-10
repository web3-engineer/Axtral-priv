"use client";

import { useState } from "react";
import Link from "next/link";
import { Leaf, ShieldCheck, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import logoPng from "@/public/axtral-logo.png";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { motion } from "framer-motion";

export default function ProducerOnboarding() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here we would normally send data to API
        setSubmitted(true);
    };

    return (
        <main className="flex min-h-screen flex-col items-center bg-muted/20">
            {/* Navbar */}
            <header className="w-full h-16 border-b border-border flex items-center justify-between px-6 lg:px-12 bg-background/80 backdrop-blur-md sticky top-0 z-50">
                <Link href="/" className="flex items-center space-x-2">
                    <Image src={logoPng} alt="Axtral Logo" width={32} height={32} className="w-8 h-8 rounded-full" />
                    <span className="text-xl font-bold tracking-tight">Axtral</span>
                </Link>
                <div className="flex items-center space-x-4">
                    <ThemeToggle />
                    <Link href="/auth/login" className="text-sm font-medium hover:text-foreground transition">Entrar</Link>
                </div>
            </header>

            <div className="w-full max-w-2xl mx-auto px-6 py-16">
                {!submitted ? (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-background border border-border rounded-xl p-8 md:p-12 shadow-sm"
                    >
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Seja um Produtor Axtral</h1>
                            <p className="text-muted-foreground">
                                Preencha o formulário abaixo para enviar sua solicitação de cadastro.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Nome do Negócio / Marca</label>
                                <input required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Ex: Myco Labs" />
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Documento (CNPJ ou CPF)</label>
                                <input required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="00.000.000/0000-00" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Descrição da Produção</label>
                                <textarea required className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Conte-nos brevemente como você cultiva ou extrai seus cogumelos..." />
                            </div>

                            <div className="bg-muted/50 p-4 rounded-lg border border-border flex items-start space-x-3 mt-8">
                                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                <div className="space-y-2">
                                    <h4 className="font-semibold text-sm">Termos de Conformidade</h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        Declaro que todos os meus produtos cumprem a legislação local e não contêm substâncias psicoativas ou controladas. Estou ciente de que a Axtral não permite alegações médicas nas descrições de produtos.
                                    </p>
                                    <label className="flex items-center space-x-2 mt-3 cursor-pointer">
                                        <input type="checkbox" required className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
                                        <span className="text-sm font-medium">Eu aceito e concordo com os termos.</span>
                                    </label>
                                </div>
                            </div>

                            <button type="submit" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 w-full mt-6">
                                Enviar Solicitação
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-background border border-border rounded-xl p-8 md:p-12 shadow-sm text-center flex flex-col items-center"
                    >
                        <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold tracking-tight mb-3">Solicitação Enviada!</h2>
                        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                            Obrigado pelo seu interesse. Nossa equipe de conformidade analisará seus dados e entrará em contato por e-mail em até 48 horas úteis para os próximos passos.
                        </p>
                        <Link href="/" className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                            Voltar para o início
                        </Link>
                    </motion.div>
                )}
            </div>
        </main>
    );
}
