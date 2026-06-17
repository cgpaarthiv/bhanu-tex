import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import bagTote from "@/assets/bag-tote.jpg";
import bagDrawstring from "@/assets/bag-drawstring.jpg";
import bagShopping from "@/assets/bag-shopping.jpg";
import bagWine from "@/assets/bag-wine.jpg";

/* =======================
   PRODUCT DATA
======================= */
export const products = [
  {
    id: "tote",
    name: "Shopping Bags",
    description:
      "Classic everyday bag ideal for retail, events, and promotions, made from durable materials",
    image: bagTote,
    sizes: ["Small (30 × 35 cm)", "Standard (38 × 42 cm)", "Large (45 × 50 cm)"],
    minOrder: 500,
    priceRange: "$1.20 – $2.50",
  },
  {
    id: "drawstring",
    name: "Tote Bags",
    description:
      "Versatile everyday tote bag suitable for retail, events, and promotions, crafted from durable materials.",
    image: bagDrawstring,
    sizes: ["Standard (35 × 45 cm)", "Large (40 × 50 cm)"],
    minOrder: 1000,
    priceRange: "$0.80 – $1.50",
  },
  {
    id: "jute",
    name: "Jute Bags",
    description:
      "Eco-friendly natural jute bag perfect for retail, groceries, and premium branding with construction.",
    image: bagShopping,
    sizes: ["Small (30 × 35 cm)", "Standard (40 × 45 cm)", "Large (45 × 50 cm)"],
    minOrder: 500,
    priceRange: "$1.50 – $3.00",
  },
  /*{
    id: "nonwoven",
    name: "Non-Woven Bags",
    description:
      "Versatile daily bag perfect for retail, events, and promotions, crafted using strong materials.",
    image: bagWine,
    sizes: ["Standard", "Large"],
    minOrder: 500,
    priceRange: "$0.60 – $1.40",
  },*/
];

/* =======================
   COMPONENT
======================= */
const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" className="py-28 bg-muted texture-linen">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sage font-body text-sm uppercase tracking-widest mb-4 block">
            Our Products
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Premium Eco-Friendly Carry Bags
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Designed for modern businesses — durable, sustainable, and crafted to elevate your brand.
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              className="group bg-gradient-to-b from-white to-secondary/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-soft hover:shadow-xl transition-all duration-500"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden bg-secondary relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="font-display text-xl text-foreground mb-2">
                  {product.name}
                </h3>

                <p className="font-body text-muted-foreground text-sm mb-6 leading-relaxed">
                  {product.description}
                </p>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-white transition-all duration-300"
                  asChild
                >
                  <Link
                    to={`/customize?product=${product.id}`}
                    className="flex items-center justify-center gap-2"
                  >
                    Explore Collection
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductsSection;
