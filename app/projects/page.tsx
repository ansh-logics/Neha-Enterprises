import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "KINFOLK Magazine",
    client: "Editorial House",
    category: "Offset Print & Perfect Binding",
    year: "2024",
  },
  {
    title: "Vanguard Tech Specs",
    client: "Vanguard Design",
    category: "Brochure & Spot UV",
    year: "2023",
  },
  {
    title: "Acme Brand Packaging",
    client: "Acme Corp",
    category: "Die-cut Box & Foil Stamping",
    year: "2024",
  },
  {
    title: "Botanica Lookbook",
    client: "Botanica Supply",
    category: "Matte Art Paper & Stitching",
    year: "2023",
  },
  {
    title: "Design Week Postcards",
    client: "NY Design Week",
    category: "Thick Cardstock & Edge Paint",
    year: "2024",
  },
  {
    title: "Artisan Coffee Labels",
    client: "Roast & Co",
    category: "Textured Paper & Debossing",
    year: "2024",
  }
];

export default function Projects() {
  return (
    <div className="flex flex-col w-full">
      <Section className="bg-foreground text-background py-16 md:py-24 border-b-2 border-foreground" container={false}>
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tighter mb-4 md:mb-6 break-words">
            Selected <span className="text-primary italic font-light inline-block rotate-[2deg] origin-bottom-left -ml-2">Works.</span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold max-w-2xl text-background/80 leading-snug">
            A showcase of our finest print runs. From luxury editorial magazines to structural packaging.
          </p>
        </div>
      </Section>

      <Section className="bg-muted py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 lg:px-4">
          {projects.map((project, i) => (
            <div key={i} className={`group relative border-2 border-foreground transition-all hover:-translate-y-1 overflow-hidden bg-background shadow-print ${i % 2 === 0 ? '-rotate-[0.5deg]' : 'rotate-[0.5deg]'}`}>
              {/* Image Placeholder */}
              <div className="w-full aspect-video bg-muted border-b-2 border-foreground flex items-center justify-center p-8 relative overflow-hidden transition-colors duration-500 group-hover:bg-accent/10">
                <Image src={i % 2 === 0 ? "/images/editorial_cover.png" : "/images/die_cut_box.png"} alt={project.title} fill className="object-cover opacity-60 mix-blend-multiply transition-transform duration-700 group-hover:scale-105 grayscale hover:grayscale-0" />
                <div className="w-3/4 h-3/4 bg-background/95 backdrop-blur-sm border-2 border-foreground shadow-[2px_2px_0_0_#111] flex items-center justify-center transition-transform duration-500 group-hover:-rotate-[1deg] relative z-10">
                   <span className="font-black text-xl sm:text-2xl uppercase tracking-widest text-foreground text-center">
                     {project.category.split(' ')[0]} <br /> Specimen
                   </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 md:p-8 flex flex-col justify-between items-start h-[180px]">
                <div className="w-full">
                  <div className="flex justify-between items-start w-full mb-2 gap-4">
                    <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-none text-foreground">{project.title}</h2>
                    <span className="font-bold bg-foreground text-background px-2 py-1 text-xs tracking-widest shrink-0 border-2 border-foreground">{project.year}</span>
                  </div>
                  <p className="font-bold text-muted-foreground uppercase tracking-widest text-sm mb-4">{project.client}</p>
                </div>
                
                <div className="w-full flex justify-between items-end border-t-2 border-foreground/10 pt-4 mt-auto">
                  <p className="text-sm font-bold text-foreground/80">{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
