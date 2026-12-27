import Hero from "@/components/home/Hero";
import Store from "@/components/home/Store";
import VisitUs from "@/components/home/VisitUs";
import Benefits from "@/components/home/Benefits";

export default function Home() {
  return (
    <main id="public-view" suppressHydrationWarning>
      <Hero />
      <Store />
      <Benefits />
      <VisitUs />
    </main>
  );
}
