import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';
import { Product, CartItem } from '@/types';

export interface CartOptions {
    size?: string;
    color?: string;
}

/** Una misma prenda con otra talla o color es otra línea de la bolsa. */
export function cartItemKey(item: { id: string } & CartOptions): string {
    return [item.id, item.size ?? '', item.color ?? ''].join('|');
}

interface CartState {
    cart: CartItem[];
    addToCart: (product: Product, options?: CartOptions) => void;
    removeFromCart: (key: string) => void;
    updateCartItemQuantity: (key: string, quantity: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            cart: [],

            addToCart: (product: Product, options: CartOptions = {}) => {
                const quantity = 1;
                const { cart } = get();
                const key = cartItemKey({ id: product.id, ...options });
                const existingItem = cart.find((item) => cartItemKey(item) === key);

                if (existingItem) {
                    const newQuantity = existingItem.quantity + quantity;
                    if (newQuantity > product.stock) {
                        toast.error('No hay suficiente stock disponible para añadir más.');
                        return;
                    }
                    
                    set({
                        cart: cart.map((item) =>
                            cartItemKey(item) === key ? { ...item, quantity: newQuantity } : item
                        )
                    });
                    toast.success(`${product.name} agregado a la bolsa`);
                } else {
                    if (quantity > product.stock) {
                        toast.error('No hay suficiente stock disponible.');
                        return;
                    }
                    
                    set({ cart: [...cart, { ...product, ...options, quantity }] });
                    toast.success(`${product.name} agregado a la bolsa`);
                }
            },

            removeFromCart: (key: string) => {
                set({ cart: get().cart.filter((item) => cartItemKey(item) !== key) });
            },

            updateCartItemQuantity: (key: string, quantity: number) => {
                if (quantity <= 0) {
                    get().removeFromCart(key);
                    return;
                }
                
                const { cart } = get();
                const updatedCart = cart.map((item) => {
                    if (cartItemKey(item) === key) {
                        if (quantity > item.stock) {
                            toast.error('No hay suficiente stock disponible.');
                            return item; // Deja la cantidad intacta
                        }
                        return { ...item, quantity };
                    }
                    return item;
                });
                
                set({ cart: updatedCart });
            },

            clearCart: () => set({ cart: [] }),
        }),
        {
            name: 'grecia-cart-storage', // name of the item in the storage (must be unique)
        }
    )
);
