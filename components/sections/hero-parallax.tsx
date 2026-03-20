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

  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <div ref={ref} className="relative w-full h-full min-h-[500px] flex items-center justify-center p-10">
      {/* Single clean bordered image */}
      <motion.div
        style={{ y }}
        className="relative w-full h-full min-h-[420px] border-2 border-foreground shadow-[8px_8px_0_0_#D6D2C8] overflow-hidden bg-muted group"
      >
        {/* CMYK top accent */}
        <div className="absolute top-0 left-0 w-full h-1.5 z-10 flex">
          <div className="flex-1 bg-cyan" />
          <div className="flex-1 bg-magenta" />
          <div className="flex-1 bg-yellow" />
          <div className="flex-1 bg-foreground" />
        </div>

        <Image
          src="/images/print_machine.png"
          alt="Neha Enterprises — Printing Press"
          fill
          className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Bottom label */}
        <div className="absolute bottom-0 left-0 right-0 bg-background/95 border-t-2 border-foreground px-4 py-2 flex justify-between items-center z-10">
          <span className="font-black text-xs uppercase tracking-widest text-foreground">Neha Enterprises</span>
          <span className="font-bold text-xs uppercase tracking-widest text-foreground/50">Est. 1998</span>
        </div>
      </motion.div>
    </div>
  );
}
