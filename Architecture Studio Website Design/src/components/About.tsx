"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <motion.h2
              className="text-5xl lg:text-6xl uppercase tracking-wider"
              style={{ fontFamily: "'Inter', sans-serif" }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Precision.
              <br />
              Innovation.
              <br />
              <span className="text-[#b08d57]">Legacy.</span>
            </motion.h2>

            <motion.div
              className="w-24 h-px bg-[#b08d57]"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            />

            <motion.p
              className="text-lg leading-relaxed text-gray-700 max-w-lg"
              style={{ fontFamily: "'Inter', sans-serif" }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Founded in 2015, Meridian Studio has been at the forefront of contemporary architecture and interior design. We believe that great design is born from the intersection of innovation, sustainability, and human experience.
            </motion.p>

            <motion.p
              className="text-lg leading-relaxed text-gray-700 max-w-lg"
              style={{ fontFamily: "'Inter', sans-serif" }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Our award-winning team of architects and designers creates spaces that not only inspire but endure, setting new standards for luxury, functionality, and environmental consciousness.
            </motion.p>

            <motion.blockquote
              className="text-xl italic text-[#1a1a1a] border-l-2 border-[#b08d57] pl-6"
              style={{ fontFamily: "'Italiana', serif" }}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              "Architecture is the thoughtful making of spaces that transform how we live, work, and connect."
            </motion.blockquote>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1651763087811-af3a6d56cf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcmNoaXRlY3R1cmUlMjBzdHVkaW98ZW58MXx8fHwxNzU3ODg5NTEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Architecture Studio"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            {/* Decorative Element */}
            <motion.div
              className="absolute -bottom-6 -right-6 w-24 h-24 border border-[#b08d57]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}