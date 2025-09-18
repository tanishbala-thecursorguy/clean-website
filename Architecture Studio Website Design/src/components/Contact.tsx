"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-32 bg-[#0d1b2a] text-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <motion.h2
                className="text-5xl lg:text-6xl uppercase tracking-wider mb-6"
                style={{ fontFamily: "'Inter', sans-serif" }}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Let's Design
                <br />
                <span className="text-[#b08d57]">Together</span>
              </motion.h2>
              
              <motion.div
                className="w-24 h-px bg-[#b08d57] mb-8"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
              
              <motion.p
                className="text-lg leading-relaxed text-white/80 max-w-lg"
                style={{ fontFamily: "'Inter', sans-serif" }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Ready to embark on your next architectural journey? We'd love to hear about your vision 
                and explore how we can bring it to life.
              </motion.p>
            </div>

            {/* Contact Information */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-white/10 group-hover:bg-[#b08d57] flex items-center justify-center transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-white/60 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>Email</p>
                  <p className="text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>hello@meridianstudio.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-white/10 group-hover:bg-[#b08d57] flex items-center justify-center transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-white/60 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>Phone</p>
                  <p className="text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-white/10 group-hover:bg-[#b08d57] flex items-center justify-center transition-all duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-white/60 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>Studio</p>
                  <p className="text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Los Angeles, California</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <label className="block text-sm uppercase tracking-wide text-white/80 mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Name
                  </label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#b08d57] transition-colors duration-300"
                    placeholder="Your full name"
                    required
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <label className="block text-sm uppercase tracking-wide text-white/80 mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Email
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#b08d57] transition-colors duration-300"
                    placeholder="your@email.com"
                    required
                  />
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <label className="block text-sm uppercase tracking-wide text-white/80 mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Project Type
                </label>
                <select
                  name="project"
                  value={formData.project}
                  onChange={handleChange}
                  className="w-full p-3 bg-white/10 border border-white/20 text-white focus:border-[#b08d57] transition-colors duration-300 rounded"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  required
                >
                  <option value="">Select a project type</option>
                  <option value="residential">Residential Design</option>
                  <option value="commercial">Commercial Architecture</option>
                  <option value="interior">Interior Design</option>
                  <option value="consultation">Design Consultation</option>
                </select>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <label className="block text-sm uppercase tracking-wide text-white/80 mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Message
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#b08d57] transition-colors duration-300 resize-none"
                  placeholder="Tell us about your project vision, timeline, and any specific requirements..."
                  required
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <Button
                  type="submit"
                  className="w-full bg-[#b08d57] hover:bg-[#b08d57]/90 text-white py-4 text-lg tracking-widest uppercase transition-all duration-300"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Send Message
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}