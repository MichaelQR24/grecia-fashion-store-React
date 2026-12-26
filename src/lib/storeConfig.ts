/**
 * Configuración pública de la tienda. Punto único para los datos de contacto y el modo de venta.
 */

/**
 * false = modo catálogo: no se muestran precios ni se cobra en línea; las consultas van a WhatsApp.
 * true  = se muestran los precios y se habilita el pago con Stripe.
 */
export const ONLINE_PAYMENTS_ENABLED: boolean = false;

export const WHATSAPP_NUMBER = '15512538886';
export const INSTAGRAM_URL = 'https://www.instagram.com/greciafashionstore/';
export const FACEBOOK_URL = 'https://www.facebook.com/GreciaFashionStore';

export function whatsappUrl(message: string): string {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Mensaje para preguntar el precio de uno o varios productos. */
export function priceInquiryMessage(items: { name: string; quantity: number }[]): string {
    if (items.length === 1 && items[0].quantity === 1) {
        return `¡Hola, Grecia Fashion Store! Me interesa este producto: *${items[0].name.trim()}*. ¿Me puede indicar el precio, las tallas y los colores disponibles?`;
    }
    const list = items.map((item) => `• ${item.quantity} x *${item.name.trim()}*`).join('\n');
    return `¡Hola, Grecia Fashion Store! Me interesan estos productos:\n${list}\n\n¿Me puede indicar el precio, las tallas y los colores disponibles?`;
}

/** La tienda pública solo muestra las categorías que empiezan así. Cadena vacía = mostrar todo. */
export const FEATURED_CATEGORY_PREFIX = 'jean';

export function isFeaturedCategory(category: string): boolean {
    return category.trim().toLowerCase().startsWith(FEATURED_CATEGORY_PREFIX);
}

/** Las fotos de Unsplash son de muestra; las reales se suben desde el panel y viven en Supabase. */
export function hasRealPhoto(imageUrl: string | null | undefined): imageUrl is string {
    return !!imageUrl && !imageUrl.startsWith('https://images.unsplash.com/');
}
