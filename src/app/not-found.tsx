import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-[80vh] flex flex-col items-center justify-center p-6 pt-32 text-center">
            <h1 className="text-4xl font-serif text-white mb-4">No encontramos esta página</h1>
            <p className="text-gray-400 mb-8">El enlace puede estar mal escrito o la página ya no existe.</p>
            <Link href="/#store" className="px-8 py-4 bg-white text-black hover:bg-grecia-accent hover:text-white rounded-full transition uppercase tracking-widest text-xs font-bold">
                Ver jeans
            </Link>
        </main>
    );
}
