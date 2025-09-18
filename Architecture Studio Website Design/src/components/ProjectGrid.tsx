"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    id: 1,
    title: "Zenith Residence",
    category: "Residential",
    location: "Beverly Hills, CA",
    year: "2024",
    image: "https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3ODA5OTU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    span: "row-span-2"
  },
  {
    id: 2,
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Manhattan, NY",
    year: "2024",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTc4NzgxODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    span: "row-span-1"
  },
  {
    id: 3,
    title: "Sanctuary Spa",
    category: "Hospitality",
    location: "Malibu, CA",
    year: "2023",
    image: "https://images.unsplash.com/photo-1628019136740-520ef507f489?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBpbnRlcmlvciUyMHNwYWNlfGVufDF8fHx8MTc1Nzg4OTUxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    span: "row-span-1"
  },
  {
    id: 4,
    title: "Urban Loft",
    category: "Residential",
    location: "Brooklyn, NY",
    year: "2023",
    image: "https://images.unsplash.com/photo-1617350337434-958da57f9ea9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZGV0YWlscyUyMGNvbmNyZXRlfGVufDF8fHx8MTc1Nzg4OTUxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    span: "row-span-2"
  }
];

export function ProjectGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="py-32 bg-[#f3f3f3]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-5xl lg:text-6xl uppercase tracking-wider mb-6"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Featured
            <br />
            <span className="text-[#b08d57]">Projects</span>
          </h2>
          <div className="w-24 h-px bg-[#b08d57]" />
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[300px]">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`group cursor-pointer ${project.span}`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              whileHover={{ y: -10 }}
            >
              <div className="relative h-full overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  
                  {/* Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500"
                    initial={false}
                    animate={hoveredProject === project.id ? { opacity: 1 } : { opacity: 0 }}
                  />
                </div>

                {/* Content */}
                <motion.div
                  className="absolute inset-0 p-8 flex flex-col justify-end text-white opacity-0 group-hover:opacity-100 transition-all duration-500"
                  initial={false}
                  animate={hoveredProject === project.id ? { y: 0 } : { y: 20 }}
                >
                  <div className="space-y-2">
                    <p 
                      className="text-sm tracking-widest uppercase text-[#b08d57]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {project.category} • {project.year}
                    </p>
                    <h3 
                      className="text-2xl lg:text-3xl"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {project.title}
                    </h3>
                    <p 
                      className="text-sm opacity-80"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {project.location}
                    </p>
                  </div>
                  
                  {/* Hover line */}
                  <motion.div
                    className="w-0 h-px bg-[#b08d57] mt-6 group-hover:w-16 transition-all duration-500"
                    initial={false}
                    animate={hoveredProject === project.id ? { width: "4rem" } : { width: 0 }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.button
            className="group relative px-12 py-4 border border-[#1a1a1a] bg-transparent hover:bg-[#1a1a1a] text-[#1a1a1a] hover:text-white transition-all duration-500 tracking-widest uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects
            <motion.div
              className="absolute bottom-0 left-0 h-px bg-[#b08d57] w-0 group-hover:w-full transition-all duration-500"
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}