"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { BookOpen, Layers, Printer, Package } from "lucide-react";

const SERVICES = [
  {
    title: "Editorial & Marketing",
    desc: "Brochures, Catalogues & Magazines, Flyers & Leaflets",
    icon: BookOpen,
    color: "bg-cyan",
    tapeColor: "bg-cyan/70",
    rotate: "-rotate-[1.5deg]",
  },
  {
    title: "Business Essentials",
    desc: "Business Cards, Letterheads, Envelopes, Notepads",
    icon: Layers,
    color: "bg-magenta",
    tapeColor: "bg-magenta/70",
    rotate: "rotate-[1deg]",
  },
  {
    title: "Promotional Products",
    desc: "T-shirts & Apparel, Mugs, Key Rings, Badges",
    icon: Printer,
    color: "bg-yellow",
    tapeColor: "bg-yellow/80",
    rotate: "-rotate-[0.5deg]",
  },
  {
    title: "Large Format Printing",
    desc: "Banners, Standees, Hoardings, Posters",
    icon: Package,
    color: "bg-foreground",
    tapeColor: "bg-foreground/60",
    rotate: "rotate-[1.5deg]",
  },
  {
    title: "Corporate Materials",
    desc: "Diaries & Planners, Calendars, Certificates",
    icon: BookOpen,
    color: "bg-cyan",
    tapeColor: "bg-cyan/70",
    rotate: "-rotate-[1deg]",
  },
  {
    title: "Labels & Packaging",
    desc: "Labels & Stickers, Custom Packaging, Folders",
    icon: Package,
    color: "bg-magenta",
    tapeColor: "bg-magenta/70",
    rotate: "rotate-[0.5deg]",
  },
];

/* ── Tape strip component ───────────────────────────────────────── */
function Tape({ color = "bg-foreground/40", rotate = "rotate-[-35deg]", style = {} }: {
  color?: string;
  rotate?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute w-12 h-5 ${color} ${rotate} z-20 opacity-80`}
      style={{
        backdropFilter: "blur(1px)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
        // subtle inner texture lines to mimic tape
        backgroundImage:
          "repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(255,255,255,0.12) 3px, rgba(255,255,255,0.12) 4px)",
        ...style,
      }}
    />
  );
}

export function ServicesScroll() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const x = useTransform(smoothProgress, [0, 1], ["0%", "-70%"]);

  return (
    <section ref={targetRef} className="relative h-auto md:h-[270vh] bg-background">

      <div className="md:sticky top-0 h-auto md:h-screen flex flex-col justify-center overflow-hidden">

        {/* ── SERVICES banner — centered & taped to the wall ─────── */}
        <div className="relative md:absolute top-0 left-0 w-full flex justify-center px-8 md:px-12 pt-10 pb-6 md:pb-0 z-20 pointer-events-none">
          <div className="relative inline-block">
            {/* Tape strip on top-left corner of heading */}
            <Tape
              color="bg-yellow/80"
              rotate="rotate-[-38deg]"
              style={{ top: -10, left: 16 }}
            />
            {/* Tape strip on top-right corner */}
            <Tape
              color="bg-cyan/80"
              rotate="rotate-[34deg]"
              style={{ top: -10, right: 16 }}
            />

            <div className="bg-foreground text-background px-12 py-6 md:py-8 -rotate-[0.4deg] shadow-[6px_6px_0_0_#a19f99]">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-background/50 mb-1 text-center">
                What We Do
              </p>
              <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none text-center">
                Services
              </h2>
            </div>
          </div>
        </div>

        {/* ── Desktop horizontal scroll track ─────────────────────── */}
        <motion.div
          style={{ x }}
          className="hidden md:flex gap-14 px-[10vw] pt-40 pb-16 items-start w-max"
        >
          {SERVICES.map((service, idx) => (
            <div
              key={idx}
              className={`relative w-[40vw] lg:w-[30vw] shrink-0 ${service.rotate} hover:rotate-0 transition-transform duration-300 ease-out`}
            >
              {/* Tape strips — top-left and top-right */}
              <Tape
                color={service.tapeColor}
                rotate="rotate-[-38deg]"
                style={{ top: -10, left: 20 }}
              />
              <Tape
                color={service.tapeColor}
                rotate="rotate-[34deg]"
                style={{ top: -10, right: 20 }}
              />

              {/* Card */}
              <div className="bg-card border-2 border-foreground shadow-[6px_6px_0_0_#a19f99] flex flex-col pt-14 px-10 pb-10 relative overflow-hidden group">
                {/* CMYK top color strip */}
                <div className={`absolute top-0 left-0 w-full h-1.5 ${service.color}`} />

                <div className="w-14 h-14 bg-background border-2 border-foreground shadow-[2px_2px_0_0_#D6D2C8] flex items-center justify-center text-foreground mb-10">
                  <service.icon className="w-7 h-7" />
                </div>

                <h3 className="text-2xl lg:text-3xl font-black uppercase tracking-tight mb-3">
                  {service.title}
                </h3>
                <p className="text-base text-foreground/70 font-medium leading-relaxed">
                  {service.desc}
                </p>

                {/* Number tag */}
                <div className="absolute top-3 right-3 bg-foreground text-background font-bold text-xs uppercase px-2 py-1 tracking-widest">
                  0{idx + 1}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* ── Mobile static stack ──────────────────────────────────── */}
        <div className="md:hidden flex flex-col gap-10 px-6 pt-6 pb-16 w-full">
          {SERVICES.map((service, idx) => (
            <div
              key={idx}
              className={`relative ${service.rotate}`}
            >
              {/* Tape strips */}
              <Tape
                color={service.tapeColor}
                rotate="rotate-[-38deg]"
                style={{ top: -10, left: 16 }}
              />
              <Tape
                color={service.tapeColor}
                rotate="rotate-[34deg]"
                style={{ top: -10, right: 16 }}
              />

              <div className="bg-card border-2 border-foreground shadow-[4px_4px_0_0_#a19f99] flex flex-col pt-12 px-6 pb-8 relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-full h-1.5 ${service.color}`} />

                <div className="w-12 h-12 bg-background border-2 border-foreground flex items-center justify-center text-foreground mb-7">
                  <service.icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-black uppercase tracking-tight mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-foreground/70 font-medium leading-relaxed">
                  {service.desc}
                </p>

                <div className="absolute top-3 right-3 bg-foreground text-background font-bold text-xs uppercase px-2 py-1 tracking-widest">
                  0{idx + 1}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
