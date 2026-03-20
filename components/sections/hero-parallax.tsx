"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export function HeroParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Ease-out subtle movements. Back layer slow, front layers slightly faster.
  const yBack = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, -15]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <div ref={ref} className="relative w-full h-full min-h-[500px] flex items-center justify-center perspective-1000">
      
      {/* Background Layer (Brochure / Paper piece) */}
      <motion.div 
        style={{ y: yBack }}
        className="absolute w-2/3 md:w-1/2 aspect-[4/5] bg-background border-2 border-foreground shadow-[2px_2px_0_0_#D6D2C8] rotate-[-6deg] translate-x-[-15%] translate-y-[-10%] flex flex-col justify-end p-4 z-0 overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-yellow"></div>
        <div className="w-full flex justify-between uppercase text-xs font-bold text-foreground">
          <span className="tracking-tight">Brochure</span>
          <span className="tracking-tight">Draft 1</span>
        </div>
      </motion.div>

      {/* Middle Layer (Magazine / Main Image) */}
      <motion.div 
        style={{ y: yMid }}
        className="absolute w-3/4 md:w-3/5 aspect-[3/4] bg-background border-2 border-foreground shadow-[4px_4px_0_0_#D6D2C8] rotate-[2deg] flex flex-col text-center overflow-hidden z-10 group"
      >
        <div className="absolute top-0 left-0 w-2 h-full bg-cyan z-20"></div>
        <Image 
          src="/images/print_machine.png" 
          alt="Print Machine Issue" 
          fill 
          className="object-cover mix-blend-multiply opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.02]" 
        />
        <div className="absolute inset-x-0 bottom-0 bg-background border-t-2 border-foreground p-3 flex justify-between uppercase font-bold text-xs ml-2">
          <span className="tracking-tight">PW.Studio</span>
          <span className="tracking-tight">Issue 01</span>
        </div>
      </motion.div>

      {/* Foreground Layer (Notepad / Small Card) */}
      <motion.div 
        style={{ y: yFront }}
        className="absolute w-1/3 md:w-1/4 aspect-square bg-card border-2 border-foreground shadow-[6px_6px_0_0_#D6D2C8] rotate-[8deg] translate-x-[60%] translate-y-[30%] p-4 flex flex-col justify-between z-20"
      >
        <div className="border-b-2 border-border pb-1 mb-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Notes</span>
        </div>
        <p className="text-xs font-medium leading-relaxed uppercase">Check registration on page 4.</p>
        <div className="w-4 h-4 rounded-none bg-magenta mt-4 self-end border-2 border-foreground"></div>
      </motion.div>

    </div>
  );
}
