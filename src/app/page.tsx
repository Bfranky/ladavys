import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CurvyFooter } from "@/components/CurvyFooter";
import { FloatingSidebar } from "@/components/FloatingSidebar";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { HowToOrder } from "@/components/HowToOrder";
import { MobileDock } from "@/components/MobileDock";
import { Payments } from "@/components/Payments";
import { Products } from "@/components/Products";
import { TrustStrip } from "@/components/TrustStrip";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { WhyUs } from "@/components/WhyUs";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream text-forest">
      <FloatingSidebar />
      <MobileDock />
      <WhatsAppFab />

      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Products />
        <WhyUs />
        <HowToOrder />
        <Gallery />
        <Payments />
        <Contact />
      </main>

      <CurvyFooter />
    </div>
  );
}
