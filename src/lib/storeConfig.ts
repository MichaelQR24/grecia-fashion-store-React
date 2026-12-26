import { colorName } from '@/lib/colors';

/**
 * Configuración pública de la tienda. Punto único para los datos de contacto y el modo de venta.
 */

/**
 * false = modo catálogo: no se muestran precios ni se cobra en línea; las consultas van a WhatsApp.
 * true  = se muestran los precios y se habilita el pago con Stripe.
 */
export const ONLINE_PAYMENTS_ENABLED: boolean = false;

export const WHATSAPP_NUMBER = '15512538886';
export const CONTACT_EMAIL = 'greciafashionstore2@gmail.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/greciafashionstore/';
export const FACEBOOK_URL = 'https://www.facebook.com/GreciaFashionStore';

export function whatsappUrl(message: string): string {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_URL = 'https://greciafashionstore.com';
export const STORE_ADDRESS = '359 Kearny Ave, Kearny, NJ 07032';
const MAP_QUERY = encodeURIComponent(`${STORE_ADDRESS}, Estados Unidos`);
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&hl=es&z=16&output=embed`;
export const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

interface InquiryItem {
    name: string;
    quantity: number;
    size?: string;
    color?: string;
}

/** Mensaje para preguntar el precio de uno o varios productos. */
export function priceInquiryMessage(items: InquiryItem[]): string {
    const describe = (item: InquiryItem) => {
        const options = [item.size && `talla ${item.size}`, item.color && `color ${colorName(item.color)}`].filter(Boolean);
        return `*${item.name.trim()}*${options.length ? ` (${options.join(', ')})` : ''}`;
    };
    const missing = ['el precio'];
    if (items.some((item) => !item.size)) missing.push('las tallas');
    if (items.some((item) => !item.color)) missing.push('los colores');
    const last = missing.length > 1 ? ` y ${missing.pop()}` : '';
    const question = `¿Me puede indicar ${missing.join(', ')}${last}${missing.length > 1 || last ? ' disponibles' : ''}?`;

    if (items.length === 1 && items[0].quantity === 1) {
        return `¡Hola, Grecia Fashion Store! Me interesa este producto: ${describe(items[0])}. ${question}`;
    }
    const list = items.map((item) => `• ${item.quantity} x ${describe(item)}`).join('\n');
    return `¡Hola, Grecia Fashion Store! Me interesan estos productos:\n${list}\n\n${question}`;
}

/** La tienda pública solo muestra las categorías que empiezan así. Cadena vacía = mostrar todo. */
export const FEATURED_CATEGORY_PREFIX = 'jean';

export function isFeaturedCategory(category: string): boolean {
    return category.trim().toLowerCase().startsWith(FEATURED_CATEGORY_PREFIX);
}

/** Las fotos antiguas de Unsplash se ocultan, salvo en los productos de ejemplo de la vista previa. */
export function hasPhoto(product: { image: string; is_sample?: boolean }): boolean {
    return !!product.image && (!!product.is_sample || !product.image.startsWith('https://images.unsplash.com/'));
}
