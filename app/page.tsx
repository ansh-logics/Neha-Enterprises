import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Hexagon, Layers, Package, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/layout/section";
import { ParallaxBackground } from "@/components/layout/parallax-background";
import { HeroParallax } from "@/components/sections/hero-parallax";
import { ServicesScroll } from "@/components/sections/services-scroll";

export default function Home() {
  return (
    <div className="flex flex-col w-full relative z-0">
      <ParallaxBackground />
      {/* Hero Section */}
      <Section className="relative overflow-hidden min-h-[85vh] flex items-center border-b-2 border-foreground" container={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch w-full">
          <div className="lg:col-span-8 p-6 md:p-12 space-y-8 flex flex-col justify-center border-b-2 lg:border-b-0 lg:border-r-2 border-foreground bg-background/50 backdrop-blur-sm">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] uppercase text-foreground">
              NEHA <br />
              <span className="text-cyan -rotate-[1deg] inline-block mix-blend-multiply">ENTERPRISES.</span>
            </h1>
            <p className="text-2xl md:text-3xl font-bold max-w-2xl leading-snug">
              A Complete Solution of All Printing Works
            </p>
            <p className="text-lg md:text-xl font-medium text-muted-foreground max-w-lg leading-snug">
              High-quality printing solutions for every need – from personalized merchandise to large-scale business branding.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="text-lg bg-foreground text-background shadow-print border-2 border-foreground rounded-none hover:-translate-y-1 hover:shadow-print-accent -rotate-[0.5deg]" asChild>
                <Link href="/contact">Get a Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg border-2 border-foreground rounded-none shadow-print-sm hover:translate-y-1 hover:shadow-none rotate-[0.5deg]" asChild>
                <Link href="/about">Our Story</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4 bg-muted/40 relative min-h-[500px] overflow-hidden flex items-center justify-center">
            <HeroParallax />
          </div>
        </div>
      </Section>

      {/* Services Horizontal Scroll Section */}
      <ServicesScroll />

      {/* Process Section */}
      <Section className="bg-background py-16 md:py-24 overflow-hidden border-t-2 border-foreground">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-16 text-center break-words px-4">
          The Print Process
        </h2>
        <div className="grid grid-cols-1 items-center justify-center md:grid-cols-3 gap-12 max-w-5xl mx-auto relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-foreground -translate-y-1/2 z-0" />
          
          {[
            { step: "01", title: "Design", text: "Submit your files or work with our in-house layout specialists.", color: "text-cyan" },
            { step: "02", title: "Print", text: "We calibrate presses and run proofs to guarantee exact colors.", color: "text-magenta" },
            { step: "03", title: "Deliver", text: "Finished products are securely packaged and shipped on time.", color: "text-yellow" },
          ].map((process, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className={`w-16 h-16 rounded-none border-2 border-foreground bg-background flex items-center justify-center text-xl font-bold mb-6 ${process.color} shadow-print-sm`}>
                {process.step}
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-tighter">{process.title}</h3>
              <p className="text-muted-foreground font-medium max-w-sm">{process.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* High Contrast CTA */}
      <Section className="bg-muted text-foreground border-y-2 border-foreground py-16 md:py-32" container={false}>
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6 md:space-y-8">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[1] break-words">
            Ready to Make an Impression?
          </h2>
          <p className="text-lg md:text-2xl font-medium text-foreground max-w-2xl mx-auto">
            Bring your next big project to life with precision and style. We are ready when you are.
          </p>
          <div className="pt-6 md:pt-8 px-4 flex justify-center">
            <Button size="lg" className="w-full sm:w-auto text-base md:text-lg border-2 border-foreground bg-cyan text-background hover:bg-magenta rounded-none shadow-print-sm transition-colors">
              <Link href="/contact">Start Your Project</Link>
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
