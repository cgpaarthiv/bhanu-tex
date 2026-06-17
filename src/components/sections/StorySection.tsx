import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const StorySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="py-24 bg-background texture-linen">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Text Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sage font-body text-sm uppercase tracking-widest mb-4 block">
              Our Story
            </span>

            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6 leading-tight">
              Three Generations of
              <br />
              <span className="text-primary">Textile Excellence</span>
            </h2>

            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                Our journey began in early 1985 as a modest weaving enterprise equipped with
                power looms, laying the foundation for a legacy rooted in craftsmanship and
                precision. From the very start, our focus has been on mastering the art of weaving,
                building deep technical knowledge and an uncompromising approach to quality that
                continues to define who we are today.
              </p>
              <p>
                Over the years, our expertise in fabric manufacturing evolved naturally into the
                creation of premium bags. Every fabric we produce is carefully crafted to meet the
                highest standards of strength, consistency, and finish. From cotton and jute to
                blended fabrics, including specialized weaves such as Dobby and Jacquard, we offer
                a complete, end-to-end solution under one roof.
              </p>
              <p>
                Sustainability is integral to our process, not an afterthought. We specialize in
                organic dyes and responsible manufacturing practices that respect both the
                environment and the craft. This commitment ensures that every product we deliver
                reflects durability, ethical values, and timeless quality — designed to perform
                and made to last.
              </p>
            </div>
          </motion.div>

          {/* Stats Grid — PROFESSIONAL & RESPONSIVE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >

            {/* Card 1 */}
            <div className="bg-card p-6 rounded-lg shadow-soft border border-border flex flex-col items-center justify-center text-center">
              <span className="font-display text-3xl md:text-4xl text-primary leading-none">
                40+
              </span>
              <span className="mt-2 text-sm md:text-base text-muted-foreground leading-snug">
                Years of Textile Expertise
              </span>
            </div>

            {/* Card 2 */}
            <div className="bg-card p-6 rounded-lg shadow-soft border border-border flex flex-col items-center justify-center text-center">
              <span className="font-display text-3xl md:text-4xl text-primary leading-none">
                300K+
              </span>
              <span className="mt-2 text-sm md:text-base text-muted-foreground leading-snug">
                Bags Produced Monthly
              </span>
            </div>

            {/* Card 3 */}
            <div className="bg-card p-6 rounded-lg shadow-soft border border-border flex flex-col items-center justify-center text-center">
              <span className="font-display text-3xl md:text-4xl text-primary leading-none">
                End-to-End
              </span>
              <span className="mt-2 text-sm md:text-base text-muted-foreground leading-snug">
                In-house Manufacturing
              </span>
            </div>

            {/* Card 4 */}
            <div className="bg-card p-6 rounded-lg shadow-soft border border-border flex flex-col items-center justify-center text-center">
              <span className="font-display text-3xl md:text-4xl text-primary leading-none">
                100%
              </span>
              <span className="mt-2 text-sm md:text-base text-muted-foreground leading-snug">
                Sustainable Materials
              </span>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
