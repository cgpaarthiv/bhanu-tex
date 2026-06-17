import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, Heart, Handshake } from "lucide-react";

const values = [
  {
    icon: Leaf,
    title: "Sustainability First",
    description:
      "We source organic cotton and recycled materials, minimizing environmental impact while maximizing quality. Our production process is designed to reduce waste and conserve resources.",
  },
  {
    icon: Heart,
    title: "Uncompromising Quality",
    description:
      "Every bag undergoes rigorous quality checks. From fabric selection to final stitching, we maintain exacting standards that have earned us the trust of leading brands worldwide.",
  },
  {
    icon: Handshake,
    title: "Partnership Approach",
    description:
      "We don't just fulfill orders—we build relationships. Our team works closely with you to understand your needs, offer solutions, and ensure your success.",
  },
];

const MissionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 gradient-hero">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-cream/70 font-body text-sm uppercase tracking-widest mb-4 block">
            Our Mission
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
            Building a Sustainable Future,
            <br />
            One Bag at a Time
          </h2>
          <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto">
            We're committed to providing businesses with eco-friendly textile
            solutions that don't compromise on quality, aesthetics, or value.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-lg border border-primary-foreground/20"
            >
              <div className="w-12 h-12 bg-primary-foreground/20 rounded-lg flex items-center justify-center mb-6">
                <value.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl text-primary-foreground mb-4">
                {value.title}
              </h3>
              <p className="font-body text-primary-foreground/70 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
