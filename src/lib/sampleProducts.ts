import type { Product } from '@/types';

/**
 * Jeans referenciales: no existen en la base de datos y se muestran con un aviso. Vaciar esta lista cuando haya jeans reales. Nombres, descripciones, tallas y colores son inventados.
 * Fotos con licencia de Unsplash: Alicia Petresc, Tamara Bellis, engin akyurt, Olivier Rule,
 * Emile Mbunzama y TuanAnh Blue.
 */
export const SAMPLE_PRODUCTS: Product[] = [
    { id: 'ejemplo-1', name: 'Jean Valentina', description: 'Ajuste ceñido con efecto levanta cola y tela que estira contigo.', sizes: ['4', '6', '8', '10', '12'], image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#1f3252'] },
    { id: 'ejemplo-2', name: 'Jean Camila', description: 'Pretina ancha que acompaña la cintura y no se baja al sentarte.', sizes: ['6', '8', '10', '12', '14'], image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#a9c4de'] },
    { id: 'ejemplo-3', name: 'Jean Mariana', description: 'Denim suave con elasticidad, cómodo para llevar todo el día.', sizes: ['4', '6', '8', '10', '12', '14'], image: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac'] },
    { id: 'ejemplo-4', name: 'Jean Salomé', description: 'Costuras traseras que realzan la figura, del trabajo a la noche.', sizes: ['6', '8', '10', '12'], image: 'https://images.unsplash.com/photo-1551524780-b8bdd6e1d094?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#1f3252'] },
    { id: 'ejemplo-5', name: 'Jean Isabella', description: 'Efecto levanta cola con pretina firme para un look más arreglado.', sizes: ['4', '6', '8', '10'], image: 'https://images.unsplash.com/photo-1565890344763-912826762ca3?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#111111'] },
    { id: 'ejemplo-6', name: 'Jean Luciana', description: 'Denim con buena caída, fácil de combinar con tacones o tenis.', sizes: ['8', '10', '12', '14', '16'], image: 'https://images.unsplash.com/photo-1714143164072-7646ef5cb24d?q=80&w=900&auto=format&fit=crop', colors: ['#1f3252'] },
    { id: 'ejemplo-7', name: 'Jean Gabriela', description: 'Tela flexible que se adapta a tus curvas y recupera su forma.', sizes: ['6', '8', '10', '12', '14'], image: 'https://images.unsplash.com/photo-1714143136372-ddaf8b606da7?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#a9c4de'] },
    { id: 'ejemplo-8', name: 'Jean Antonia', description: 'Un básico de horma colombiana para usar todos los días.', sizes: ['6', '8', '10', '12', '14', '16'], image: 'https://images.unsplash.com/photo-1714143136367-7bb68f3f0669?q=80&w=900&auto=format&fit=crop', colors: ['#4f7cac', '#1f3252'] },
].map((product) => ({
    price: 0,
    category: 'Jeans colombianos',
    stock: 10,
    is_sample: true,
    ...product,
}));
