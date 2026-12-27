import { NextResponse } from 'next/server';
import { supabasePublic } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/**
 * Supabase pausa los proyectos gratuitos con poca actividad en 7 días.
 * vercel.json llama a esta ruta cada 3 horas: el plan Hobby solo admite tareas diarias, por eso son ocho.
 */
export async function GET() {
    // Consultas a una tabla real: responder sin leer datos podría no contar como actividad
    const results = await Promise.all([
        supabasePublic.from('products').select('id').limit(1),
        supabasePublic.from('products').select('id').order('created_at', { ascending: false }).limit(5),
        supabasePublic.from('products').select('category').gt('stock', 0).limit(20),
    ]);

    const failed = results.find(({ error }) => error)?.error;
    if (failed) {
        console.error('Keepalive de Supabase falló:', failed.message);
        return NextResponse.json({ ok: false }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
}
