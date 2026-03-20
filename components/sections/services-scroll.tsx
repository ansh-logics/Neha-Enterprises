"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { BookOpen, Layers, Printer, Package } from "lucide-react";

const SERVICES = [
  { 
    title: "Editorial & Marketing", 
    desc: "Elevate your brand with premium print quality. (Brochures, Catalogues & Magazines, Flyers & Leaflets)", 
    icon: BookOpen, 
    color: "bg-cyan" 
  },
  { 
    title: "Business Essentials", 
    desc: "Professional stationery for daily corporate needs. (Business Cards, Letterheads, Envelopes, Notepads)", 
    icon: Layers, 
    color: "bg-magenta" 
  },
  { 
    title: "Promotional Products", 
    desc: "Custom items that make your business memorable. (T-shirts & Apparel, Mugs, Key Rings, Badges)", 
    icon: Printer, 
    color: "bg-yellow" 
  },
  { 
    title: "Large Format Printing", 
    desc: "Big prints for big impact. (Banners, Standees, Hoardings, Posters)", 
    icon: Package, 
    color: "bg-foreground" 
  },
  { 
    title: "Corporate Materials", 
    desc: "Structured solutions for organized operations. (Diaries & Planners, Calendars, Certificates)", 
    icon: BookOpen, 
    color: "bg-cyan" 
  },
  { 
    title: "Labels & Packaging", 
    desc: "Premium finishing for physical products. (Labels & Stickers, Custom Packaging, Folders)", 
    icon: Package, 
    color: "bg-magenta" 
  },
];

export function ServicesScroll() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Use a smooth spring to soften the translation, mimicking ease-out
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map scroll progress (0 -> 1) to horizontal translation (0% -> -75% assuming 4 cards roughly 100vw total extra)
  // To show all 4 cards horizontally, we must slide left by 100% minus the viewport width. Wait, the inner container width dictates this.
  // Actually, animating the x percent is simpler: x: ["0%", "-50%"] depending on wrapper width.
  // Using 'x' directly on a flex container:
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-70%"]); // -70% covers sliding 6 elements

  return (
    <section ref={targetRef} className="relative h-auto md:h-[300vh] bg-background border-b-2 border-foreground">
      {/* Sticky Container */}
      <div className="md:sticky top-0 h-auto md:h-screen flex flex-col justify-center overflow-hidden border-t-2 border-foreground">
        
        {/* Header Block Desktop / Mobile */}
        <div className="relative md:absolute top-0 left-0 w-full p-8 md:p-12 z-20 pointer-events-none bg-background md:bg-transparent border-b-2 border-foreground md:border-none">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-foreground mb-4 md:mix-blend-difference md:text-background">
            Our Core <br className="hidden md:block"/> Expertise
          </h2>
          <p className="text-lg font-bold uppercase tracking-tight max-w-md md:mix-blend-difference md:text-background text-foreground">
            From high-end editorial magazines to custom structural packaging.
          </p>
        </div>

        {/* Horizontal Scroll Track (Desktop active, Mobile static wrap) */}
        <motion.div 
          style={{ x }} 
          className="hidden md:flex gap-12 px-[10vw] pt-32 pb-16 items-center w-max"
        >
          {SERVICES.map((service, idx) => (
            <div 
              key={idx} 
              className="w-[45vw] lg:w-[35vw] shrink-0 bg-card border-2 border-foreground shadow-[4px_4px_0_0_#D6D2C8] flex flex-col pt-16 px-12 pb-12 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 ease-out"
            >
              {/* Color Accents */}
              <div className={`absolute top-0 left-0 w-full h-2 ${service.color}`} />
              
              <div className="w-16 h-16 bg-background border-2 border-foreground shadow-[2px_2px_0_0_#D6D2C8] flex items-center justify-center text-foreground mb-12 -rotate-[1deg] group-hover:rotate-[0deg] transition-transform">
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-3xl lg:text-4xl font-black uppercase tracking-tight mb-4">{service.title}</h3>
              <p className="text-lg text-foreground/80 font-medium leading-relaxed max-w-[90%]">
                {service.desc}
              </p>

              {/* Decorative Number */}
              <div className="absolute top-4 right-4 bg-foreground text-background font-bold text-xs uppercase px-2 py-1 tracking-widest">
                0{idx + 1}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Mobile View (Static Stack) */}
        <div className="md:hidden flex flex-col gap-8 px-6 pt-12 pb-16 w-full relative">
          {SERVICES.map((service, idx) => (
            <div 
              key={idx} 
              className="w-full shrink-0 bg-card border-2 border-foreground shadow-[4px_4px_0_0_#D6D2C8] flex flex-col pt-12 px-6 pb-8 relative overflow-hidden"
            >
              {/* Color Accents */}
              <div className={`absolute top-0 left-0 w-full h-2 ${service.color}`} />
              
              <div className="w-12 h-12 bg-background border-2 border-foreground shadow-[2px_2px_0_0_#D6D2C8] flex items-center justify-center text-foreground mb-8">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-3">{service.title}</h3>
              <p className="text-base text-foreground/80 font-medium leading-relaxed">
                {service.desc}
              </p>

              <div className="absolute top-4 right-4 bg-foreground text-background font-bold text-xs uppercase px-2 py-1 tracking-widest">
                0{idx + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
