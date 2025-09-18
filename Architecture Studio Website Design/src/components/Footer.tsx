"use client";

import { motion } from "motion/react";
import { Instagram, Twitter, Linkedin, ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Studio Info */}
          <div className="space-y-6">
            <motion.h3
              className="text-2xl uppercase tracking-widest"
              style={{ fontFamily: "'Inter', sans-serif" }}
              whileHover={{ letterSpacing: "0.2em" }}
              transition={{ duration: 0.3 }}
            >
              Meridian Studio
            </motion.h3>
            <p 
              className="text-white/60 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Creating exceptional architectural and interior design experiences that inspire and endure.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Linkedin].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/20 hover:border-[#b08d57] flex items-center justify-center transition-all duration-300 hover:bg-[#b08d57]"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-6">
            <h4 
              className="text-lg uppercase tracking-wide text-[#b08d57]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Navigation
            </h4>
            <nav className="space-y-4">
              {["Projects", "Studio", "Services", "Contact"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-white/60 hover:text-white transition-colors duration-300 group"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  whileHover={{ x: 5 }}
                >
                  <span className="flex items-center">
                    {item}
                    <ArrowUpRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </span>
                </motion.a>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 
              className="text-lg uppercase tracking-wide text-[#b08d57]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Services
            </h4>
            <nav className="space-y-4">
              {[
                "Residential Design",
                "Commercial Architecture", 
                "Interior Design",
                "Design Consultation"
              ].map((service) => (
                <motion.a
                  key={service}
                  href="#services"
                  className="block text-white/60 hover:text-white transition-colors duration-300"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  whileHover={{ x: 5 }}
                >
                  {service}
                </motion.a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 
              className="text-lg uppercase tracking-wide text-[#b08d57]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Contact
            </h4>
            <div className="space-y-4 text-white/60" style={{ fontFamily: "'Inter', sans-serif" }}>
              <p>Los Angeles, California</p>
              <motion.a
                href="mailto:hello@meridianstudio.com"
                className="block hover:text-white transition-colors duration-300"
                whileHover={{ x: 5 }}
              >
                hello@meridianstudio.com
              </motion.a>
              <motion.a
                href="tel:+15551234567"
                className="block hover:text-white transition-colors duration-300"
                whileHover={{ x: 5 }}
              >
                +1 (555) 123-4567
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p 
              className="text-white/40 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              © {currentYear} Meridian Studio. All rights reserved.
            </p>
            <div className="flex space-x-8 text-sm text-white/40">
              <motion.a
                href="#"
                className="hover:text-white transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
                whileHover={{ y: -2 }}
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#"
                className="hover:text-white transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
                whileHover={{ y: -2 }}
              >
                Terms of Service
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}