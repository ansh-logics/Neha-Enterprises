"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const PROJECTS = [
  {
    title: "Corporate Calendars",
    type: "Highlight",
    image: "/images/editorial_cover.png", // Keeping existing placeholder images
    client: "Kinfolk",
    year: "2024",
    aspect: "aspect-[4/5]",
    bg: "bg-background",
    accent: "bg-cyan",
  },
  {
    title: "Magazines & Editorial",
    type: "Printing",
    image: "/images/die_cut_box.png",
    client: "Acme",
    year: "2024",
    aspect: "aspect-square",
    bg: "bg-card",
    accent: "bg-magenta",
  },
  {
    title: "Premium Brochures",
    type: "Marketing",
    image: "/images/vintage_studio.png",
    client: "Internal",
    year: "2023",
    aspect: "aspect-[4/5]",
    bg: "bg-background",
    accent: "bg-yellow",
  },
  {
    title: "Packaging Boxes",
    type: "Structural",
    image: "/images/print_machine.png",
    client: "Archive",
    year: "2023",
    aspect: "aspect-square",
    bg: "bg-card",
    accent: "bg-foreground",
  },
  {
    title: "Stickers & Merch",
    type: "Promo",
    image: "/images/editorial_cover.png",
    client: "Brand",
    year: "2023",
    aspect: "aspect-[4/5]",
    bg: "bg-background",
    accent: "bg-cyan",
  }
];

export function PortfolioParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Alternating very subtle parallax logic: 
  // Evens move slightly up, odds move slightly down (relative to standard scroll view)
  const yEven = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const yOdd = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative w-full pt-8">
      {PROJECTS.map((project, idx) => {
        const isEven = idx % 2 === 0;
        const yOffset = isEven ? yEven : yOdd;
        const rotate = isEven ? "-0.5deg" : "1deg";

        return (
          <motion.div
            key={idx}
            style={{ y: yOffset }}
            className={`relative group cursor-pointer ${project.aspect} ${project.bg} border-2 border-foreground shadow-[4px_4px_0_0_#D6D2C8] transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-[6px_6px_0_0_#121212] flex flex-col justify-between overflow-hidden`}
            initial={{ rotate: rotate }}
          >
            {/* Image Layer */}
            <div className={`absolute top-0 left-0 w-full h-1 ${project.accent} z-20 transition-all duration-300 group-hover:h-2`}></div>
            <Image 
              src={project.image} 
              alt={project.title} 
              fill 
              className="object-cover mix-blend-multiply opacity-90 transition-transform duration-500 ease-out group-hover:scale-105" 
            />

            {/* Top Bar */}
            <div className="w-full flex justify-between p-4 relative z-10 transition-transform duration-300 ease-out group-hover:-translate-y-1">
              <span className={`font-bold text-xs uppercase tracking-widest text-background bg-foreground px-2 py-1 border border-transparent transition-colors`}>{project.client}</span>
              <span className="font-bold text-xs uppercase tracking-widest text-background bg-foreground px-2 py-1">{project.year}</span>
            </div>

            {/* Bottom Content Layer */}
            <div className="text-center relative z-10 p-4 transition-transform duration-300 ease-out group-hover:translate-y-1">
              <div className="bg-background border-2 border-foreground p-3 inline-block shadow-[4px_4px_0_0_#D6D2C8]">
                <span className="font-black text-xl uppercase text-foreground block mb-1 tracking-tight">{project.title}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/80 block">{project.type}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
