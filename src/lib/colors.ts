const COLOR_NAMES: Record<string, string> = {
    '#111111': 'negro',
    '#f3f4f6': 'blanco',
    '#d2b48c': 'beige',
    '#5c4033': 'marrón',
    '#8b0000': 'rojo vino',
    '#dda7a5': 'rosa',
    '#4f7cac': 'azul medio',
    '#1f3252': 'azul oscuro',
    '#a9c4de': 'azul claro',
};

/** Nombre legible de un color guardado como hexadecimal. */
export function colorName(hex: string): string {
    return COLOR_NAMES[hex.toLowerCase()] ?? hex;
}
