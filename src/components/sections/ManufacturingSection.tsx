import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Factory, Shield, Tag, Users } from "lucide-react";

const capabilities = [
  {
    icon: Factory,
    title: "Modern Production Facility",
    description:
      "Our manufacturing facility equipped with state-of-the-art sewing machines, printing equipment, and quality control stations.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description:
      "Every batch undergoes multi-stage quality checks including fabric testing, stitching inspection, and durability tests.",
  },
  {
    icon: Tag,
    title: "Custom Branding Solutions",
    description:
      "Custom branding solutions designed to showcase your identity precision logo placement, refined finishes, and durable prints on premium textile bags.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description:
      "Our skilled artisans,technicians and experienced team brings craftsmanship and precision to every order.",
  },
];

const materials = [
  { name: "Organic Cotton", icon: "/materials/cotton.png" },
  { name: "Re-Cycled Cotton", icon: "/materials/recycled.png" },
  { name: "Hemp", icon: "/materials/hemp.png" },
  { name: "Jute", icon: "/materials/jute.png" },
  { name: "Non-Woven Fabric", icon: "/materials/nonwoven2.png" },
];

const ManufacturingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} id="manufacturing" className="py-24 gradient-hero">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16">

        {/* Capabilities */}
        <div className="grid sm:grid-cols-2 gap-6">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-primary-foreground/10 backdrop-blur-sm p-6 rounded-lg border border-primary-foreground/20"
            >
              <cap.icon className="w-6 h-6 text-primary-foreground mb-3" />
              <h3 className="font-display text-primary-foreground">
                {cap.title}
              </h3>
              <p className="text-primary-foreground/70 text-sm mt-2">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Materials Infographic */}
        <div className="relative space-y-10 lg:pl-24">
          {materials.map((material, index) => (
            <motion.div
              key={material.name}
              initial={{ opacity: 0, x: 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="flex items-center gap-6"
            >
              {/* Icon — FIXED CIRCLE ON MOBILE */}
              <div className="w-20 aspect-square shrink-0 rounded-full overflow-hidden bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center border border-primary-foreground/20">
                <img
                  src={material.icon}
                  alt={material.name}
                  className="w-12 h-12 object-contain"
                />
              </div>

              {/* Name Box */}
              <div className="w-full max-w-[320px] bg-primary-foreground/10 backdrop-blur-sm rounded-lg px-6 sm:px-8 py-5 border border-primary-foreground/20 flex items-center justify-center">
                <h4 className="font-display text-lg text-primary-foreground text-center whitespace-nowrap">
                  {material.name}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ManufacturingSection;
