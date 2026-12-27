"use client";

import { useState } from "react";
import Image from "next/image";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { colorName } from "@/lib/colors";
import { hasPhoto, ONLINE_PAYMENTS_ENABLED, priceInquiryMessage, whatsappUrl } from "@/lib/storeConfig";
import { useCartStore } from "@/store/useCartStore";
import type { Product } from "@/types";

export default function ProductCard({ product, onZoom }: { product: Product; onZoom: (imageUrl: string) => void }) {
    const { addToCart } = useCartStore();
    const [size, setSize] = useState<string>();
    const [color, setColor] = useState<string>();
    const isOutOfStock = product.stock <= 0;
    const showPhoto = hasPhoto(product);

    return (
        <div className="group relative transition duration-[1.5s] animate-fade-in-up flex flex-col">
            <div className={`relative overflow-hidden mb-5 bg-[#0a0a0a] aspect-[3/4] rounded-[2rem] shadow-xl hover:shadow-[0_20px_40px_rgba(221,167,165,0.08)] transition-all duration-700 ${showPhoto ? 'cursor-pointer' : ''}`} onClick={() => showPhoto && onZoom(product.image)}>
                {showPhoto ? <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`object-cover transition duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] ${isOutOfStock ? 'grayscale opacity-30' : 'group-hover:scale-105 opacity-90 group-hover:opacity-100'}`}
                /> : <PhotoPlaceholder />}

                <div className="absolute inset-0 bg-black/5 group-hover:bg-[#4a2e2d]/20 transition duration-700 z-10 pointer-events-none mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-700 z-10 pointer-events-none"></div>

                {/* BADGES METADATA DATABASE */}
                {isOutOfStock ? (
                    <div className="absolute inset-x-0 bottom-6 flex items-center justify-center z-10 animate-pulse">
                        <span className="bg-red-900/90 backdrop-blur-md text-red-100 px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase rounded-full border border-red-500/30 shadow-2xl">
                            Agotado
                        </span>
                    </div>
                ) : (
                    <div className="absolute top-5 left-5 flex flex-col gap-2 z-20 items-start">
                        {product.stock > 0 && product.stock <= 5 && (
                            <div className="bg-grecia-accent/90 backdrop-blur-md text-white text-[9px] font-bold px-4 py-1.5 uppercase tracking-[0.2em] shadow-[0_5px_15px_rgba(221,167,165,0.4)] rounded-full">
                                ÚLTIMAS {product.stock}
                            </div>
                        )}
                        {product.is_sample && (
                            <div className="bg-black/80 text-white text-[11px] font-medium px-3 py-1 rounded-full">
                                Modelo referencial
                            </div>
                        )}
                        {product.is_bestseller && (
                            <div className="bg-[#DDA7A5]/90 backdrop-blur-md text-black text-[9px] font-bold px-4 py-1.5 uppercase tracking-[0.15em] shadow-[0_5px_15px_rgba(221,167,165,0.4)] rounded-full flex items-center">
                                <i className="fas fa-crown text-black/70 mr-1.5"></i> Best Seller
                            </div>
                        )}
                        {product.is_new && (
                            <div className="bg-white/90 backdrop-blur-md text-black text-[9px] font-bold px-4 py-1.5 uppercase tracking-[0.15em] shadow-[0_5px_15px_rgba(255,255,255,0.4)] rounded-full flex items-center">
                                ✨ Nuevo
                            </div>
                        )}
                        {product.is_offer && (
                            <div className="bg-red-500/90 backdrop-blur-md text-white text-[9px] font-bold px-4 py-1.5 uppercase tracking-[0.15em] shadow-[0_5px_15px_rgba(239,68,68,0.4)] rounded-full flex items-center">
                                Sale %
                            </div>
                        )}
                    </div>
                )}

                {!isOutOfStock && showPhoto && (
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 flex justify-end pointer-events-none">
                        <button
                            onClick={(e) => { e.stopPropagation(); onZoom(product.image); }}
                            className="bg-black/60 hover:bg-black backdrop-blur-md text-white w-10 h-10 rounded-full flex items-center justify-center transition border border-white/10 pointer-events-auto shadow-lg"
                            title="Ver tamaño real"
                            aria-label={`Ver imagen ampliada de ${product.name}`}>
                            <i className="fas fa-expand-alt"></i>
                        </button>
                    </div>
                )}
            </div>

            <div className="text-center px-1 flex-grow flex flex-col justify-between">
                <div>
                    <h3 className="font-sans font-medium text-gray-200 text-sm md:text-[15px] mb-1 hover:text-white cursor-pointer transition tracking-wide">{product.name}</h3>
                    {product.description && <p className="text-xs text-gray-400 leading-relaxed mb-3">{product.description}</p>}

                    <div className="flex justify-center items-center gap-3 mb-3">
                        {ONLINE_PAYMENTS_ENABLED && <span className="text-white font-serif italic text-lg">${product.price}</span>}
                        
                    </div>
                </div>

                <div>
                    {product.colors && product.colors.length > 0 && (
                            <div className="flex justify-center items-center gap-1 mb-3" role="group" aria-label="Color">
                                {product.colors.map(hex => (
                                    <button
                                        key={hex}
                                        type="button"
                                        onClick={() => setColor(color === hex ? undefined : hex)}
                                        aria-pressed={color === hex}
                                        aria-label={`Color ${colorName(hex)}`}
                                        title={colorName(hex)}
                                        className="p-1.5"
                                    >
                                        <span className={`block w-5 h-5 rounded-full border border-gray-600 ${color === hex ? 'ring-2 ring-grecia-accent ring-offset-2 ring-offset-black' : ''}`} style={{ backgroundColor: hex }}></span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {product.sizes && product.sizes.length > 0 && (
                            <div className="flex flex-wrap justify-center gap-2 mb-3" role="group" aria-label="Talla">
                                {product.sizes.map(option => (
                                    <button
                                        key={option}
                                        type="button"
                                        onClick={() => setSize(size === option ? undefined : option)}
                                        aria-pressed={size === option}
                                        aria-label={`Talla ${option}`}
                                        className={`min-w-10 h-10 px-2 rounded-lg border text-sm transition ${size === option ? 'bg-white text-black border-white' : 'text-gray-300 border-gray-700 hover:border-white'}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}

                        <a
                            href={whatsappUrl(`¡Hola, Grecia Fashion Store! ¿Me ayudan a elegir mi talla para *${product.name.trim()}*?`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-xs text-grecia-accent hover:text-white transition mt-1 mb-5 border-b border-dashed border-grecia-accent/40"
                        >
                            ¿No sabes tu talla? Pregúntanos
                        </a>
                        {!ONLINE_PAYMENTS_ENABLED && !isOutOfStock && (
                        <a
                            href={whatsappUrl(priceInquiryMessage([{ name: product.name, quantity: 1, size, color }]))}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full bg-[#25D366] text-black py-3 mb-2 font-bold text-[10px] uppercase tracking-[0.15em] hover:bg-[#1ebe5b] transition-all duration-300 rounded-lg shadow-lg"
                            aria-label={`Consultar el precio de ${product.name} por WhatsApp`}>
                            <i className="fab fa-whatsapp mr-2 text-sm"></i> Consultar Precio
                        </a>
                    )}
                    {!isOutOfStock ? (
                        <button
                            onClick={() => addToCart(product, { size, color })}
                            className="w-full bg-white text-black py-3 font-bold text-[10px] uppercase tracking-[0.15em] hover:bg-grecia-accent hover:text-white transition-all duration-300 rounded-lg shadow-lg"
                            aria-label={`Agregar ${product.name} a la bolsa de compras`}>
                            <i className="fas fa-shopping-bag mr-2"></i> Agregar a la Bolsa
                        </button>
                    ) : (
                        <button
                            disabled
                            className="w-full bg-gray-900/50 text-gray-500 py-3 font-bold text-[10px] uppercase tracking-[0.15em] rounded-lg cursor-not-allowed border border-gray-800"
                            aria-label={`${product.name} agotado — no disponible`}>
                            Agotado
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
