import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import StorySection from "@/components/sections/StorySection";
import MissionSection from "@/components/sections/MissionSection";
import ProductsSection from "@/components/sections/ProductsSection";
import ManufacturingSection from "@/components/sections/ManufacturingSection";

import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <StorySection />
        <MissionSection />
        <ProductsSection />
        <ManufacturingSection />

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
