"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Home, Building2, Palette, Lightbulb, Ruler, Users } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description: "Luxury homes that reflect your lifestyle and values, combining comfort with architectural excellence."
  },
  {
    icon: Building2,
    title: "Commercial Architecture",
    description: "Innovative commercial spaces that enhance productivity and create lasting impressions for your business."
  },
  {
    icon: Palette,
    title: "Interior Design",
    description: "Sophisticated interior environments that seamlessly blend aesthetics with functionality."
  },
  {
    icon: Lightbulb,
    title: "Design Consultation",
    description: "Expert guidance throughout your project, from concept development to final implementation."
  },
  {
    icon: Ruler,
    title: "Space Planning",
    description: "Optimal spatial arrangements that maximize efficiency while maintaining design integrity."
  },
  {
    icon: Users,
    title: "Project Management",
    description: "Comprehensive oversight ensuring seamless execution from design to completion."
  }
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="services" className="py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-5xl lg:text-6xl uppercase tracking-wider mb-6"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Our
            <br />
            <span className="text-[#b08d57]">Services</span>
          </h2>
          <div className="w-24 h-px bg-[#b08d57] mx-auto mb-8" />
          <p 
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            We offer comprehensive design services that transform spaces into extraordinary environments, 
            tailored to your unique vision and requirements.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="p-8 bg-white border border-gray-100 hover:border-[#b08d57]/30 hover:shadow-xl transition-all duration-500 h-full">
                {/* Icon */}
                <motion.div
                  className="mb-6"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-16 h-16 rounded-full bg-[#f3f3f3] group-hover:bg-[#b08d57] flex items-center justify-center transition-all duration-500">
                    <service.icon 
                      className="w-8 h-8 text-[#1a1a1a] group-hover:text-white transition-colors duration-500" 
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 
                    className="text-xl group-hover:text-[#b08d57] transition-colors duration-300"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {service.title}
                  </h3>
                  
                  <p 
                    className="text-gray-600 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {service.description}
                  </p>

                  {/* Hover Line */}
                  <motion.div
                    className="w-0 h-px bg-[#b08d57] group-hover:w-12 transition-all duration-500"
                    initial={false}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p 
            className="text-lg text-gray-600 mb-8 max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Ready to transform your space? Let's discuss how our expertise can bring your vision to life.
          </p>
          <motion.button
            className="group relative px-12 py-4 bg-[#1a1a1a] text-white hover:bg-[#b08d57] transition-all duration-500 tracking-widest uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Project
            <motion.div
              className="absolute bottom-0 left-0 h-px bg-white/30 w-0 group-hover:w-full transition-all duration-500"
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}