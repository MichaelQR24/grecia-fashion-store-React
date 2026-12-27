import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import SentryInitializer from "@/components/SentryInitializer";
import { SITE_URL, whatsappUrl } from "@/lib/storeConfig";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Jeans colombianos en New Jersey | Grecia Fashion Store",
  description: "Jeans colombianos para mujer en Kearny, New Jersey. Consulta precio, tallas y colores por WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${poppins.variable} scroll-smooth`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="antialiased font-sans text-white bg-black">
        <Toaster position="top-center" toastOptions={{ 
            style: { background: '#111', color: '#fff', border: '1px solid #333' } 
        }} />
        <SentryInitializer />
        <Header />
        {children}
        <Footer />

        {/* Botón Flotante WhatsApp */}
        <a href={whatsappUrl("Hola, quisiera asesoría sobre Grecia Fashion")} target="_blank" rel="noopener noreferrer" className="float-wa" title="Asesoría Personalizada" aria-label="Escribir por WhatsApp">
          <i className="fab fa-whatsapp text-2xl"></i>
        </a>
      </body>
    </html>
  );
}
