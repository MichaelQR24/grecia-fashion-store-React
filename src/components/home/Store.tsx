"use client";

import { useState } from "react";
import Image from "next/image";
import { useProductStore } from "@/store/useProductStore";
import ProductCard from "@/components/home/ProductCard";
import { SAMPLE_PRODUCTS } from "@/lib/sampleProducts";
import { hasPhoto, isFeaturedCategory } from "@/lib/storeConfig";

export default function Store() {
    const { products: allProducts } = useProductStore();
    // Primero los jeans cargados desde el panel; los productos antiguos (sin foto propia) no se muestran
    const products = [...allProducts.filter(p => isFeaturedCategory(p.category) && hasPhoto(p)), ...SAMPLE_PRODUCTS];
    const [activeCategory, setActiveCategory] = useState<string>("Ver Todo");
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // Extraer categorías únicas dinámicamente, más la de "Ver Todo"
    const categoriesSet = new Set(products.map(p => p.category));
    const categories = ["Ver Todo", ...Array.from(categoriesSet)];

    // Filtrar los productos para el render principal
    const filteredProducts = activeCategory === "Ver Todo"
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <section id="store" className="py-20 bg-[#050505] min-h-screen border-t border-gray-900">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <span className="text-grecia-accent text-[10px] md:text-xs tracking-[0.3em] font-bold uppercase flex items-center justify-center gap-3 mb-3">
                        <span className="w-8 h-[1px] bg-grecia-accent/50"></span> Moda colombiana <span className="w-8 h-[1px] bg-grecia-accent/50"></span>
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-light mt-2 text-white tracking-wide">
                        Nuestros <span className="italic text-gray-400 font-medium">Jeans</span>
                    </h2>
                </div>

                {SAMPLE_PRODUCTS.length > 0 && (
                    <p className="text-center text-sm text-gray-300 mb-10">Modelos y fotos referenciales. Consulta disponibilidad por WhatsApp.</p>
                )}

                {/* Filtro de Categorías */}
                {categories.length > 2 && <div className="flex flex-wrap justify-center gap-2 mb-16 max-w-4xl mx-auto">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2.5 rounded-full text-[10px] sm:text-xs uppercase tracking-widest transition-all duration-300 ${activeCategory === cat
                                ? 'bg-grecia-accent text-white font-bold shadow-[0_5px_15px_rgba(221,167,165,0.4)] tracking-[0.2em]'
                                : 'bg-[#111] text-gray-400 font-medium hover:bg-[#1a1a1a] hover:text-white border border-gray-800'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} onZoom={setSelectedImage} />
                    ))}
                </div>
            </div>

            {/* MODAL DE IMAGEN COMPLETA (LIGHTBOX) */}
            {selectedImage && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-12 animate-fade-in-up">
                    <button
                        onClick={() => setSelectedImage(null)}
                        aria-label="Cerrar imagen"
                        className="absolute z-10 top-6 right-6 md:top-10 md:right-10 text-white/50 hover:text-white transition bg-black/50 w-12 h-12 rounded-full flex items-center justify-center"
                    >
                        <i className="fas fa-times text-2xl"></i>
                    </button>
                    <div className="relative w-full h-full max-w-5xl max-h-[85vh] rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(221,167,165,0.15)] bg-[#050505]">
                        <Image
                            src={selectedImage}
                            alt="Vista Ampliada"
                            fill
                            sizes="90vw"
                            className="object-contain"
                        />
                    </div>
                </div>
            )}
        </section>
    );
}
