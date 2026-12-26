import type { Product } from '@/types';

/**
 * Jeans de ejemplo para la vista previa. Nombres, tallas y colores son provisionales.
 * Fotos con licencia de Unsplash: Alicia Petresc, Tamara Bellis, engin akyurt, Olivier Rule,
 * Emile Mbunzama y TuanAnh Blue.
 */
export const SAMPLE_PRODUCTS: Product[] = [
    { id: 'ejemplo-1', name: 'Jean Valentina', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#1f3252'], is_new: true },
    { id: 'ejemplo-2', name: 'Jean Camila', image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#a9c4de'], is_bestseller: true },
    { id: 'ejemplo-3', name: 'Jean Mariana', image: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac'] },
    { id: 'ejemplo-4', name: 'Jean Salomé', image: 'https://images.unsplash.com/photo-1551524780-b8bdd6e1d094?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#1f3252'] },
    { id: 'ejemplo-5', name: 'Jean Isabella', image: 'https://images.unsplash.com/photo-1565890344763-912826762ca3?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#111111'], is_new: true },
    { id: 'ejemplo-6', name: 'Jean Luciana', image: 'https://images.unsplash.com/photo-1714143164072-7646ef5cb24d?q=80&w=900&auto=format&fit=crop', colors: ['#1f3252'] },
    { id: 'ejemplo-7', name: 'Jean Gabriela', image: 'https://images.unsplash.com/photo-1714143136372-ddaf8b606da7?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#a9c4de'] },
    { id: 'ejemplo-8', name: 'Jean Antonia', image: 'https://images.unsplash.com/photo-1714143136367-7bb68f3f0669?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#1f3252'] },
].map((product) => ({
    price: 0,
    category: 'Jeans colombianos',
    stock: 10,
    sizes: ['6', '8', '10', '12', '14'],
    is_sample: true,
    ...product,
}));
