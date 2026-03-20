"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const PORTFOLIO_ITEMS = [
  {
    title: "Editorial Magazines",
    type: "Printing",
    image: "/images/magazines.png",
    client: "Kinfolk",
  },
  {
    title: "Corporate Calendars",
    type: "Highlight",
    image: "/images/calendars.png",
    client: "Acme Corp",
  },
  {
    title: "Premium Brochures",
    type: "Marketing",
    image: "/images/brochures.png",
    client: "Internal",
  },
  {
    title: "Luxury Packaging",
    type: "Structural",
    image: "/images/packaging.png",
    client: "Archive",
  },
  {
    title: "Visiting Cards",
    type: "Business Essentials",
    image: "/images/visiting_cards.png",
    client: "Brand Studio",
  },
  {
    title: "Large Format Posters",
    type: "Events",
    image: "/images/posters.png",
    client: "Nova Outdoors",
  }
];

export function PortfolioMarquee() {
  // We duplicate the array to allow for a seamless infinite scroll loop
  const duplicateItems = [...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS];

  return (
    <div className="relative w-full h-[600px] sm:h-[700px] overflow-hidden bg-background border-2 border-foreground shadow-[4px_4px_0_0_#D6D2C8] flex items-center justify-center p-4 group">
      {/* 
        3D Perspective Wrapper 
        - perspective creates the depth
      */}
      <div 
        className="relative w-full h-full flex items-center justify-center"
        style={{ perspective: "1000px" }}
      >
        {/*
          Transform Container
          - rotateX tilts it backwards like a table (up to 30deg prevents it from looking too chaotic)
          - rotateZ adds a slight isometric diagonal offset
        */}
        <div
          className="relative flex w-max gap-8"
          style={{ 
            transform: "rotateX(25deg) rotateZ(-5deg)",
            transformStyle: "preserve-3d" 
          }}
        >
          {/* Framer Motion Infinite Track */}
          <motion.div
            className="flex w-max gap-8 md:gap-12"
            animate={{
              x: ["0%", "-50%"], // 50% because we duplicated the array perfectly
            }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 25, // Very slow 25 seconds loop for calm viewing
            }}
            // Added hover pause capability, but doing it on the parent group level might be tricky with framer motion directly via CSS.
            // We use standard framer whileHover on the track isn't perfect, so letting it be continuous is more premium.
          >
            {duplicateItems.map((item, idx) => (
              <div 
                key={idx}
                className="w-[280px] h-[360px] md:w-[320px] md:h-[420px] flex-shrink-0 relative group/card cursor-pointer bg-background border-2 border-foreground shadow-[6px_6px_0_0_#D6D2C8] transition-transform duration-500 ease-out hover:-translate-y-4 hover:shadow-[12px_12px_0_0_#121212]"
              >
                <div className="w-full h-full relative overflow-hidden bg-muted">
                    <Image 
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover mix-blend-multiply opacity-90 transition-transform duration-700 ease-out group-hover/card:scale-105"
                    />
                </div>
                {/* Clean caption bar at bottom */}
                <div className="absolute bottom-0 left-0 w-full p-4 bg-background border-t-2 border-foreground flex justify-between items-center transition-transform duration-300">
                  <span className="font-bold text-sm uppercase tracking-widest text-foreground">{item.title}</span>
                  <span className="font-bold text-xs uppercase tracking-widest text-background bg-foreground px-2 py-1">{item.client}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Subtle overlay gradient to mask edges if desired, keeping it clean for print style might be better without it. */}
    </div>
  );
}
