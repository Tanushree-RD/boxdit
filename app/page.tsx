import { Atmosphere } from "@/components/landing/Atmosphere";
import { FeatureScenes, FinalCta } from "@/components/landing/FeatureScenes";
import { PosterMarquee } from "@/components/landing/PosterMarquee";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="landing-theme relative min-h-screen overflow-x-clip bg-transparent text-foreground selection:bg-accent/25 selection:text-foreground">
      <Atmosphere />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          <Hero />
          <PosterMarquee />
          <FeatureScenes />
          <FinalCta />
        </main>

        <Footer />
      </div>
    </div>
  );
}
