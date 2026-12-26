import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { OverviewSection } from "@/components/landing/OverviewSection";

export default function Home() {
  return (
    <div className="landing-theme flex min-h-screen flex-col bg-background text-foreground selection:bg-accent/20 selection:text-foreground">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <OverviewSection />
      </main>

      <Footer />
    </div>
  );
}
