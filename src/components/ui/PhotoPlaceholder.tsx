/** Espacio de marca para productos que aún no tienen una foto propia. */
export default function PhotoPlaceholder({ compact = false }: { compact?: boolean }) {
    return (
        <div className="absolute inset-0 denim-bg flex flex-col items-center justify-center text-center p-2">
            <span className={`font-serif italic text-grecia-accent ${compact ? 'text-sm' : 'text-3xl'}`}>Grecia</span>
            {!compact && <span className="text-[10px] uppercase tracking-[0.25em] text-gray-300 mt-3">Foto próximamente</span>}
        </div>
    );
}
