import { useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Send,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/components/sections/ProductsSection";

/* =======================
   GALLERY IMPORTS
======================= */

/* Tote (7 images) */
import toteOrangePattern from "@/assets/gallery/tote-orange-pattern.jpeg";
import toteCustomLogo from "@/assets/gallery/tote-custom-logo.jpg";
import tote4 from "@/assets/gallery/tote-4.jpg";
import tote5 from "@/assets/gallery/tote-5.jpg";
import tote6 from "@/assets/gallery/tote-6.jpg";
import tote7 from "@/assets/gallery/tote-7.jpg";
import tote8 from "@/assets/gallery/tote-8.jpg";
import tote9 from "@/assets/gallery/tote-9.jpg";
import tote10 from "@/assets/gallery/tote-10.jpg";



/* Drawstring (6 images) */
import drawstring1 from "@/assets/gallery/drawstring-1.jpg";
import drawstring2 from "@/assets/gallery/drawstring-2.jpg";
import drawstring3 from "@/assets/gallery/drawstring-3.jpg";
import drawstring4 from "@/assets/gallery/drawstring-4.jpg";
import drawstring5 from "@/assets/gallery/drawstring-5.jpg";
import drawstring6 from "@/assets/gallery/drawstring-6.jpg";
import drawstring7 from "@/assets/gallery/drawstring-7.jpg";
import drawstringBlueRose from "@/assets/gallery/drawstring-blue-rose.webp";
import drawstringButterfly from "@/assets/gallery/drawstring-butterfly.webp";
import drawstringLotusSling from "@/assets/gallery/drawstring-lotus-sling.webp";


/* Jute */
import juteAlukkasTrio from "@/assets/gallery/jute-alukkas-trio.jpg";
import juteAlukkasMaroon from "@/assets/gallery/jute-alukkas-maroon.jpg";
import juteAlukkasGold from "@/assets/gallery/jute-alukkas-gold.jpg";
import juteAlukkasSide from "@/assets/gallery/jute-alukkas-side.jpg";
import juteTealZip from "@/assets/gallery/jute-teal-zip.jpg";
import juteMustardZip from "@/assets/gallery/jute-mustard-zip.jpg";
import jutePlumZip from "@/assets/gallery/jute-plum-zip.jpg";
import juteNaturalNavy from "@/assets/gallery/jute-natural-navy.jpg";
import jutePurpleLotus from "@/assets/gallery/jute-purple-lotus.webp";
import juteNaturalZip from "@/assets/gallery/jute-natural-zip.webp";

/* =======================
   GALLERY ARRAYS
======================= */

const toteGalleryImages = [
  { src: toteOrangePattern, title: "Printed Pattern Tote" },
  { src: toteCustomLogo, title: "Custom Logo Tote" },
  { src: tote4, title: "Heavy Duty Tote" },
  { src: tote5, title: "Corporate Branding Tote" },
  { src: tote6, title: "Eco Canvas Tote" },
  { src: tote7, title: "Large Capacity Tote" },
  { src: tote8, title: "Eco Canvas" },
  { src: tote9, title: "Large Capacity" },
  { src: tote10, title: "Capacity" },
];

const drawstringGalleryImages = [
  { src: drawstring1, title: "Drawstring Bag – Natural" },
  { src: drawstring2, title: "Custom Logo Drawstring" },
  { src: drawstring3, title: "Eco Drawstring Bag" },
  { src: drawstring4, title: "Event Giveaway Bag" },
  { src: drawstring5, title: "Premium Cotton Drawstring" },
  { src: drawstring6, title: "Bulk Promotion Bag" },
  { src: drawstring7, title: "Bulk Promotion" },
  { src: drawstringBlueRose, title: "Blue Rose Zipper Tote" },
  { src: drawstringButterfly, title: "Butterfly Print Tote" },
  { src: drawstringLotusSling, title: "Lotus Print Sling Bag" },

];

const juteGalleryImages = [
  { src: juteAlukkasTrio, title: "Retail Collection" },
  { src: juteAlukkasMaroon, title: "Compact Gift Bag" },
  { src: juteAlukkasGold, title: "Gold Print Edition" },
  { src: juteAlukkasSide, title: "Structured Design" },
  { src: juteTealZip, title: "Teal Zipper Tote" },
  { src: juteMustardZip, title: "Mustard Zipper Tote" },
  { src: jutePlumZip, title: "Plum Zipper Tote" },
  { src: juteNaturalNavy, title: "Custom Logo Jute" },
  { src: jutePurpleLotus, title: "Purple Lotus Print Jute" },
  { src: juteNaturalZip, title: "Natural Zipper Jute" },
];

/* =======================
   COMPONENT
======================= */

const Customize = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedProduct = searchParams.get("product") || "tote";
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const currentProduct =
    products.find((p) => p.id === selectedProduct) || products[0];

  const currentGalleryImages =
    selectedProduct === "tote"
      ? toteGalleryImages
      : selectedProduct === "drawstring"
      ? drawstringGalleryImages
      : juteGalleryImages;

  const galleryTitle =
    selectedProduct === "tote"
      ? "Shopping Bag Collection"
      : selectedProduct === "jute"
      ? "Jute Bag Collection"
      : "Tote Bag Collection";

  const galleryDescription =
    selectedProduct === "tote"
      ? "Classic everyday bag ideal for retail, events, and promotions, made from durable materials."
      : selectedProduct === "jute"
      ? "Eco-friendly natural jute bag perfect for retail, groceries, and premium branding with construction."
      : "Versatile everyday tote bag suitable for retail, events, and promotions, crafted from durable materials.";

  /* 🔥 CORRECT REDIRECT + SCROLL */
  const goToContact = () => {
    navigate("/");

    setTimeout(() => {
      const contactSection = document.getElementById("contact");
      contactSection?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
    <header className="gradient-hero border-b sticky top-0 z-50">
      <div className="relative container mx-auto px-6 py-4 flex items-center">
        
        {/* Left: Back */}
        <Link
        to="/"
        className="flex items-center gap-2 text-white z-10"
        >
          <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Home</span>
          </Link>
          
          {/* Center: Title (true center on mobile) */}
          <h1 className="absolute left-1/2 -translate-x-1/2 font-display text-xl text-white">
          {currentProduct.name}
          </h1>
          
        </div>
      </header>


      <main className="container mx-auto px-6 py-10">
        {/* Gallery Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h2 className="text-3xl font-display mb-3">{galleryTitle}</h2>
          <p className="text-muted-foreground">{galleryDescription}</p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentGalleryImages.map((image, index) => (
            <div
              key={index}
              className="aspect-[3/4] rounded-lg overflow-hidden relative group cursor-pointer"
              onClick={() => {
                setLightboxIndex(index);
                setLightboxOpen(true);
              }}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 
                group-hover:opacity-100 transition-opacity duration-300 
                flex items-center justify-center">
                <span className="text-white text-sm tracking-wide">
                  Click to view fullscreen
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA BUTTON */}
        <div className="mt-16 flex justify-center">
          <Button size="lg" className="px-10" onClick={goToContact}>
            <Send className="w-4 h-4 mr-2" />
            Send Inquiry
          </Button>
        </div>
      </main>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
          <button
            className="absolute top-6 right-6 text-white"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="w-8 h-8" />
          </button>

          {lightboxIndex > 0 && (
            <button
              className="absolute left-6 text-white"
              onClick={() => setLightboxIndex((i) => i - 1)}
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
          )}

          <img
            src={currentGalleryImages[lightboxIndex].src}
            className="max-w-[90vw] max-h-[90vh] object-contain"
          />

          {lightboxIndex < currentGalleryImages.length - 1 && (
            <button
              className="absolute right-6 text-white"
              onClick={() => setLightboxIndex((i) => i + 1)}
            >
              <ChevronRight className="w-10 h-10" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Customize;
