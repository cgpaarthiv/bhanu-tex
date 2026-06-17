import { motion } from "framer-motion";
import { ArrowDown, Leaf, Factory, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-manufacturing.jpg";

const HeroSection = () => {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Sustainable textile bag manufacturing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-primary-foreground/80 text-sm font-body">
                <Leaf className="w-4 h-4" />
                <span>Eco-Friendly Materials</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80 text-sm font-body">
                <Factory className="w-4 h-4" />
                <span>B2B Wholesale</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80 text-sm font-body">
                <Award className="w-4 h-4" />
                <span>Custom Branding</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6">
              Premium Textile Bags
              <br />
              <span className="text-canvas">Crafted for Your Brand</span>
            </h1>

            {/* Subheadline */}
            <p className="font-body text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-xl leading-relaxed">
              Wholesale manufacturer of sustainable Organic Cotton,
              <br/> 
              Re-Cycled Cotton, Hemp, Jute, Non-Woven Fabric.
              Custom branding, and exceptional quality for
              businesses worldwide.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" onClick={scrollToProducts}>
                Explore Products
              </Button>
              <Button variant="heroOutline" asChild>
                <a href="#contact">Request Quotation</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
