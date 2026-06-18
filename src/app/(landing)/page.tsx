import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { VisualShowcase } from "@/components/landing/visual-showcase";
import { Templates } from "@/components/landing/templates";
import { FAQ } from "@/components/landing/faq";
import { CTA } from "@/components/landing/cta";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden font-sans">
      <main className="relative z-10">
        <Hero />
        <Features />
        <VisualShowcase />
        <Templates />
        <FAQ />
        <CTA />
      </main>
    </div>
  );
}