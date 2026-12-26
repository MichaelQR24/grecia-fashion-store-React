import Hero from "@/components/home/Hero";
import Store from "@/components/home/Store";
import VisitUs from "@/components/home/VisitUs";
import { SAMPLE_PRODUCTS } from "@/lib/sampleProducts";
import Benefits from "@/components/home/Benefits";

// Los productos de ejemplo solo se muestran en las vistas previas de Vercel, nunca en producción.
const sampleProducts = process.env.VERCEL_ENV === "preview" ? SAMPLE_PRODUCTS : undefined;

export default function Home() {
  return (
    <main id="public-view" suppressHydrationWarning>
      <Hero />
      <Store sampleProducts={sampleProducts} />
      <Benefits />
      <VisitUs />
    </main>
  );
}
