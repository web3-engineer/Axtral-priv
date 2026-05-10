import Link from "next/link";
import { Search } from "lucide-react";
import Image from "next/image";
import logoPng from "@/public/axtral-logo.png";
import { ThemeToggle } from "@/components/ui/theme-toggle";

// Dados simulados para o marketplace
const mockProducts = [
    { id: "1", name: "Extrato de Juba de Leão - Foco", producer: "Myco Labs", price: 49.99, frequency: "Mensal", imageUrl: "https://images.unsplash.com/photo-1605651048601-523e4210e7b8?w=800&q=80" },
    { id: "2", name: "Tintura de Cordyceps - Energia", producer: "Earth Origins", price: 39.99, frequency: "Quinzenal", imageUrl: "https://images.unsplash.com/photo-1583344600109-1f4961e93892?w=800&q=80" },
    { id: "3", name: "Cápsulas Noturnas de Reishi", producer: "Zenith Fungi", price: 54.99, frequency: "Mensal", imageUrl: "https://images.unsplash.com/photo-1596484552834-6a58f850d0a1?w=800&q=80" },
    { id: "4", name: "Suporte Imunológico Turkey Tail", producer: "Myco Labs", price: 44.99, frequency: "Mensal", imageUrl: "https://images.unsplash.com/photo-1568285906371-10c0e789d984?w=800&q=80" },
];

export default function MarketplacePage() {
    return (
        <main className="flex min-h-screen flex-col items-center">
            {/* Navbar */}
            <header className="w-full h-16 border-b border-border flex items-center justify-between px-6 lg:px-12 bg-background/80 backdrop-blur-md sticky top-0 z-50">
                <Link href="/" className="flex items-center space-x-2">
                    <Image src={logoPng} alt="Axtral Logo" width={32} height={32} className="w-8 h-8 rounded-full" />
                    <span className="text-xl font-bold tracking-tight">Axtral</span>
                </Link>
                <div className="flex items-center space-x-4">
                    <ThemeToggle />
                    <Link href="/auth/login" className="text-sm font-medium hover:text-foreground transition">Entrar</Link>
                    <Link href="/dashboard/client" className="text-sm font-medium hover:text-foreground transition">Minhas Assinaturas</Link>
                </div>
            </header>

            <div className="w-full max-w-7xl px-6 lg:px-12 py-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 space-y-4 md:space-y-0">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Marketplace</h1>
                        <p className="text-muted-foreground mt-2">Descubra microdoses de cogumelos funcionais curados.</p>
                    </div>
                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input 
                            type="text" 
                            placeholder="Buscar produtos..." 
                            className="w-full h-10 pl-10 pr-4 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {mockProducts.map((product) => (
                        <Link href={`/product/${product.id}`} key={product.id} className="group flex flex-col rounded-xl border border-border bg-card text-card-foreground overflow-hidden hover:shadow-md transition-all duration-200">
                            <div className="aspect-[4/3] w-full relative overflow-hidden bg-muted">
                                <img 
                                    src={product.imageUrl} 
                                    alt={product.name} 
                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-5 flex flex-col flex-grow">
                                <span className="text-xs font-semibold text-muted-foreground mb-1">{product.producer}</span>
                                <h3 className="font-semibold text-lg leading-tight mb-2 line-clamp-2">{product.name}</h3>
                                <div className="mt-auto flex items-end justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-lg font-bold">R$ {product.price.toFixed(2)}</span>
                                        <span className="text-xs text-muted-foreground">{product.frequency}</span>
                                    </div>
                                    <div className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-md">
                                        Assinar
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
