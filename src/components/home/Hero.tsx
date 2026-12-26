import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section id="home" className="relative sm:h-[100vh] h-[90vh] flex items-center justify-center overflow-hidden border-b border-gray-900">
            <div className="absolute inset-0 z-0 denim-bg">
                {/* Foto provisional de lan deng, licencia de Unsplash */}
                <Image src="https://images.unsplash.com/photo-1560243563-062bfc001d68?q=80&w=2000&auto=format&fit=crop" alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70"></div>
            </div>

            <div className="container mx-auto px-6 relative z-20 text-center flex flex-col items-center pt-20">
                <div className="glass-panel p-8 md:p-16 rounded-[2.5rem] animate-fade-in-up max-w-3xl w-full mx-auto border-t border-white/10">
                    <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif font-light text-white mb-6 leading-tight drop-shadow-2xl">
                        Jeans <br /><span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-grecia-accent via-pink-200 to-white">colombianos</span>
                    </h1>
                    <p className="text-sm md:text-lg font-light text-gray-300 mb-10 mx-auto drop-shadow-md tracking-wider max-w-lg leading-relaxed">
                        Elige tu modelo y pregúntanos precio, tallas y colores por WhatsApp.
                    </p>
                    <Link href="/#store" className="inline-block bg-white text-black px-12 md:px-14 py-4 font-bold text-xs tracking-[0.2em] uppercase hover:bg-grecia-accent hover:text-white transition-all duration-500 rounded-full">
                        Ver jeans
                    </Link>
                </div>
            </div>
        </section>
    );
}
