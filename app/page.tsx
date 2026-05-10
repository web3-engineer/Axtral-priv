"use client";

import { useState, useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, Leaf, Zap } from "lucide-react";
import IntroOverlay from "@/src/components/main/intro-overlay";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Image from "next/image";

import logoPng from "@/public/axtral-logo.png";

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

// Dados simulados para vitrine na Home
const mockProducts = [
    { id: "1", name: "Extrato de Juba de Leão - Foco", producer: "Myco Labs", price: 49.99, frequency: "Mensal", imageUrl: "https://images.unsplash.com/photo-1605651048601-523e4210e7b8?w=800&q=80" },
    { id: "2", name: "Tintura de Cordyceps - Energia", producer: "Earth Origins", price: 39.99, frequency: "Quinzenal", imageUrl: "https://images.unsplash.com/photo-1583344600109-1f4961e93892?w=800&q=80" },
    { id: "3", name: "Cápsulas Noturnas de Reishi", producer: "Zenith Fungi", price: 54.99, frequency: "Mensal", imageUrl: "https://images.unsplash.com/photo-1596484552834-6a58f850d0a1?w=800&q=80" },
];

export default function Home() {
    const [showIntro, setShowIntro] = useState(true);
    const [startContent, setStartContent] = useState(false);

    const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

    useEffect(() => {
        if (showIntro) {
            document.body.style.overflow = "hidden";
            window.scrollTo(0, 0);
        } else {
            const t = setTimeout(() => { document.body.style.overflow = ""; }, 100);
            return () => clearTimeout(t);
        }
    }, [showIntro]);

    useIsomorphicLayoutEffect(() => {
        window.history.scrollRestoration = "manual";
    }, []);

    const handleIntroComplete = () => {
        setShowIntro(false);
        setTimeout(() => {
            setStartContent(true);
        }, 400); 
    };

    return (
        <main className="flex min-h-screen flex-col items-center">
            <AnimatePresence mode="wait">
                {showIntro && (
                    <IntroOverlay key="intro-overlay" onComplete={handleIntroComplete} />
                )}
            </AnimatePresence>

            {startContent && (
                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    transition={{ duration: 1.5 }}
                    className="w-full flex flex-col items-center overflow-hidden"
                >
                    {/* Navbar */}
                    <header className="w-full h-16 border-b border-border flex items-center justify-between px-6 lg:px-12 bg-background/80 backdrop-blur-md sticky top-0 z-50">
                        <motion.div 
                            initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}
                            className="flex items-center"
                        >
                            <Link href="/">
                                <Image src={logoPng} alt="Axtral Logo" width={40} height={40} className="w-10 h-10 rounded-full hover:opacity-80 transition" />
                            </Link>
                        </motion.div>
                        <motion.nav 
                            initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
                            className="hidden md:flex space-x-6 text-sm font-medium text-muted-foreground"
                        >
                            <Link href="/marketplace" className="hover:text-foreground transition">Marketplace</Link>
                            <Link href="/dashboard/producer" className="hover:text-foreground transition">Para Produtores</Link>
                            <Link href="/legal/compliance" className="hover:text-foreground transition">Compliance</Link>
                        </motion.nav>
                        <motion.div 
                            initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}
                            className="flex items-center space-x-4"
                        >
                            <ThemeToggle />
                            <Link href="/auth/login" className="text-sm font-medium hover:text-foreground transition">Entrar</Link>
                            <Link href="/marketplace" className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-md shadow-sm hover:bg-primary/90 transition">
                                Começar
                            </Link>
                        </motion.div>
                    </header>

                    {/* Hero Section */}
                    <motion.section 
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        className="w-full flex flex-col items-center justify-center text-center px-4 py-24 md:py-32 max-w-5xl"
                    >
                        <motion.div variants={itemVariants} className="inline-flex items-center rounded-full border border-border px-3 py-1 text-sm font-medium bg-muted/50 text-muted-foreground mb-8">
                            <ShieldCheck className="w-4 h-4 mr-2" />
                            Cogumelos Funcionais 100% Legais
                        </motion.div>
                        
                        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-foreground">
                            Eleve sua mente. <br className="hidden md:block" /> 
                            <span className="font-light tracking-normal bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-sky-600 animate-pulse">
                                Por assinatura.
                            </span>
                        </motion.h1>
                        
                        <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10">
                            Descubra microdoses de cogumelos funcionais permitidos por lei, produzidos pelos melhores cultivadores. Entregues mensalmente na sua porta. Sem promessas médicas, apenas foco e clareza.
                        </motion.p>
                        
                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                            <Link href="/marketplace" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
                                Explorar Marketplace
                            </Link>
                            <Link href="/onboarding/producer" className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                                Seja um Produtor
                            </Link>
                        </motion.div>
                    </motion.section>

                    {/* Featured Subscriptions Section */}
                    <section className="w-full bg-muted/20 py-24 border-t border-border/50">
                        <motion.div 
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: "-100px" }}
                            className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center"
                        >
                            <motion.div variants={itemVariants} className="text-center mb-12">
                                <h2 className="text-3xl font-bold tracking-tight mb-3">Assinaturas em Destaque</h2>
                                <p className="text-muted-foreground max-w-2xl mx-auto">
                                    Conheça nossos planos de suplementação funcional mais populares, entregues diretamente na sua casa de forma contínua.
                                </p>
                            </motion.div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                                {mockProducts.map((product) => (
                                    <motion.div variants={itemVariants} key={product.id}>
                                        <Link href={`/product/${product.id}`} className="group flex flex-col rounded-2xl border border-border bg-card text-card-foreground overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                            <div className="aspect-[4/3] w-full relative overflow-hidden bg-muted">
                                                <img 
                                                    src={product.imageUrl} 
                                                    alt={product.name} 
                                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                                                />
                                            </div>
                                            <div className="p-6 flex flex-col flex-grow">
                                                <span className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">{product.producer}</span>
                                                <h3 className="font-bold text-xl leading-tight mb-4 line-clamp-2">{product.name}</h3>
                                                <div className="mt-auto flex items-end justify-between border-t border-border pt-4">
                                                    <div className="flex flex-col">
                                                        <span className="text-2xl font-black">R$ {product.price.toFixed(2)}</span>
                                                        <span className="text-xs text-muted-foreground">{product.frequency}</span>
                                                    </div>
                                                    <div className="text-sm font-semibold bg-primary/10 text-primary px-4 py-2 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                        Assinar
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                            
                            <motion.div variants={itemVariants} className="mt-12">
                                <Link href="/marketplace" className="text-primary font-medium hover:underline inline-flex items-center">
                                    Ver todos os produtos <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                </Link>
                            </motion.div>
                        </motion.div>
                    </section>

                    {/* Footer */}
                    <footer className="w-full py-12 px-6 lg:px-12 border-t border-border mt-auto">
                        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
                            <p>&copy; 2026 Axtral. Todos os direitos reservados.</p>
                            <div className="flex space-x-6 mt-4 md:mt-0">
                                <Link href="/legal/terms" className="hover:text-foreground">Termos</Link>
                                <Link href="/legal/privacy" className="hover:text-foreground">Privacidade</Link>
                                <Link href="/legal/compliance" className="hover:text-foreground">Compliance</Link>
                            </div>
                        </div>
                    </footer>
                </motion.div>
            )}
        </main>
    );
}