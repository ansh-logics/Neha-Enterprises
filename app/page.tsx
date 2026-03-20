import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/layout/section";
import { ParallaxBackground } from "@/components/layout/parallax-background";
import { HeroParallax } from "@/components/sections/hero-parallax";
import { ServicesScroll } from "@/components/sections/services-scroll";

export default function Home() {
  return (
    <div className="flex flex-col w-full relative z-0">
      <ParallaxBackground />

      {/* ═══════════════════════════════════════════════════════ */}
      {/* HERO                                                    */}
      {/* ═══════════════════════════════════════════════════════ */}
      <Section className="relative overflow-hidden min-h-[85vh] flex items-center" container={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch w-full">
          <div className="lg:col-span-8 p-6 md:p-12 space-y-8 flex flex-col justify-center lg:border-r-2 border-foreground bg-background/50 backdrop-blur-sm">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] uppercase text-foreground">
              NEHA <br />
              <span className="text-cyan -rotate-[1deg] inline-block mix-blend-multiply">ENTERPRISES.</span>
            </h1>
            <p className="text-2xl md:text-3xl font-bold max-w-2xl leading-snug">
              A Complete Solution of All Printing Works
            </p>
            <div className="flex flex-wrap gap-0 pt-2">
              <span className="bg-cyan text-background font-black text-sm md:text-base uppercase tracking-widest px-4 py-2 border-2 border-foreground">Best Price</span>
              <span className="bg-magenta text-background font-black text-sm md:text-base uppercase tracking-widest px-4 py-2 border-2 border-foreground border-l-0">Best Quality</span>
              <span className="bg-yellow text-foreground font-black text-sm md:text-base uppercase tracking-widest px-4 py-2 border-2 border-foreground border-l-0">Instant Service</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="text-lg bg-foreground text-background shadow-print border-2 border-foreground rounded-none hover:-translate-y-1 hover:shadow-print-accent -rotate-[0.5deg]" asChild>
                <Link href="/contact">Contact Us <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-4 bg-muted/40 relative min-h-[500px] overflow-hidden items-center justify-center">
            <HeroParallax />
          </div>
        </div>
      </Section>


      {/* ═══════════════════════════════════════════════════════ */}
      {/* ABOUT                                                   */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section id="about">
        {/* About Banner */}
        <Section className="bg-background text-foreground py-20 md:py-32 relative overflow-hidden">
          {/* About banner — taped to the page */}
          <div className="relative max-w-4xl mx-auto">
            {/* Tape top-left */}
            <div className="absolute -top-3 left-8 w-14 h-5 bg-yellow/80 -rotate-[38deg] z-20 shadow-sm" style={{backgroundImage:"repeating-linear-gradient(90deg,transparent,transparent 3px,rgba(255,255,255,0.15) 3px,rgba(255,255,255,0.15) 4px)"}} />
            {/* Tape top-right */}
            <div className="absolute -top-3 right-8 w-14 h-5 bg-magenta/60 rotate-[34deg] z-20 shadow-sm" style={{backgroundImage:"repeating-linear-gradient(90deg,transparent,transparent 3px,rgba(255,255,255,0.15) 3px,rgba(255,255,255,0.15) 4px)"}} />
            <div className="text-center space-y-6 md:space-y-8 relative z-10 p-8 md:p-12 border-2 border-foreground shadow-[6px_6px_0_0_#D6D2C8] bg-foreground text-background -rotate-[0.5deg]">
              <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter break-words">
                About NEHA ENTERPRISES
              </h2>
              <p className="text-xl md:text-3xl font-bold max-w-2xl mx-auto leading-snug">
                A Complete Solution of All Printing Works
              </p>
            </div>
          </div>
        </Section>

        {/* Foundation */}
        <Section className="bg-muted py-20 md:py-32 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="space-y-6 text-center sm:text-left">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter break-words">
                The <br className="hidden md:block" /> Foundation
              </h2>
              <div className="w-24 h-2 bg-foreground mx-auto sm:mx-0"></div>
              <p className="text-lg sm:text-xl font-medium leading-relaxed">
                With over 25 years of industry experience, Neha Enterprises is a name you can trust for precision, quality, and exceptional service. Led by Indrasen Sharma, we combine decades of expertise with modern printing technology to deliver results that exceed expectations.
              </p>
              <p className="text-lg sm:text-xl font-medium leading-relaxed">
                Whether it&apos;s a small personal project or a large-scale corporate order, we handle every job with the same dedication to perfection. Our commitment is to bring your visions to life with absolute craft and care.
              </p>
            </div>
            {/* Foundation image — taped */}
            <div className="relative mt-8 sm:mt-0">
              {/* Tape top-left */}
              <div className="absolute -top-3 left-6 w-14 h-5 bg-cyan/70 -rotate-[38deg] z-20 shadow-sm" style={{backgroundImage:"repeating-linear-gradient(90deg,transparent,transparent 3px,rgba(255,255,255,0.15) 3px,rgba(255,255,255,0.15) 4px)"}} />
              {/* Tape top-right */}
              <div className="absolute -top-3 right-6 w-14 h-5 bg-yellow/80 rotate-[34deg] z-20 shadow-sm" style={{backgroundImage:"repeating-linear-gradient(90deg,transparent,transparent 3px,rgba(255,255,255,0.15) 3px,rgba(255,255,255,0.15) 4px)"}} />
              <div className="relative min-h-[350px] sm:min-h-[500px] border-2 border-foreground bg-primary p-6 flex flex-col items-center justify-center rotate-[1.5deg] shadow-[4px_4px_0_0_#111] overflow-hidden group">
                <Image src="/images/vintage_studio.png" alt="Vintage Print Studio" fill className="object-cover opacity-60 mix-blend-multiply transition-transform duration-700 group-hover:scale-105" />
                <div className="w-3/4 h-3/4 bg-background/95 backdrop-blur-sm border-2 border-foreground flex flex-col items-center justify-center p-8 text-center -rotate-[1deg] relative z-10 shadow-[4px_4px_0_0_#111]">
                  <span className="font-black text-4xl sm:text-5xl uppercase tracking-tighter text-foreground mb-4">Est. 1998</span>
                  <span className="font-bold text-sm uppercase tracking-widest text-foreground/50 border-t-2 border-foreground/10 pt-4">First Edition</span>
                </div>
              </div>
            </div>
          </div>
        </Section>

      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* SERVICES                                               */}
      {/* ═══════════════════════════════════════════════════════ */}
      <ServicesScroll />

      {/* Core Values */}
      <Section className="bg-background overflow-hidden py-20 md:py-28">
        <div className="text-center mb-10 md:mb-16 px-4">
          {/* Core Values label */}
          <div className="relative inline-block mb-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter break-words">Core <br className="md:hidden" /> Values</h2>
          </div>
          <p className="text-foreground font-bold uppercase tracking-wider mt-3 md:mt-4 text-base md:text-lg max-w-xl mx-auto opacity-70">The principles that guide every print run.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-0">
          {[
            { title: "Precision", text: "Zero tolerance for misalignment. We measure twice, print once, and scrutinize every detail." },
            { title: "Craftsmanship", text: "Printing is an art. We combine traditional techniques with modern technology to deliver the best of both worlds." },
            { title: "Reliability", text: "Deadlines matter. When we commit to a delivery date, we stick to it. No excuses, just results." },
          ].map((value, i) => (
            <Card key={i} className={`transition-transform border-2 border-foreground bg-background shadow-print hover:shadow-print-sm hover:translate-y-1 ${i === 1 ? "rotate-[0.5deg]" : ""} ${i === 2 ? "-rotate-[0.5deg]" : ""}`}>
              <CardHeader className="border-b-2 border-foreground/10">
                <div className="text-5xl font-black text-foreground/10 mb-2">0{i + 1}</div>
                <CardTitle className="text-xl sm:text-2xl font-black uppercase tracking-tight">{value.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-foreground font-medium">{value.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-muted overflow-hidden px-4 md:px-8 py-20 md:py-28">
        {/* Why Choose Us card — taped */}
        <div className="relative max-w-4xl mx-auto mt-8 mb-8">
          {/* Tape top-left */}
          <div className="absolute -top-3 left-8 w-14 h-5 bg-magenta/60 -rotate-[38deg] z-20 shadow-sm" style={{backgroundImage:"repeating-linear-gradient(90deg,transparent,transparent 3px,rgba(255,255,255,0.15) 3px,rgba(255,255,255,0.15) 4px)"}} />
          {/* Tape top-right */}
          <div className="absolute -top-3 right-8 w-14 h-5 bg-cyan/70 rotate-[34deg] z-20 shadow-sm" style={{backgroundImage:"repeating-linear-gradient(90deg,transparent,transparent 3px,rgba(255,255,255,0.15) 3px,rgba(255,255,255,0.15) 4px)"}} />
          <div className="border-2 border-foreground p-8 md:p-16 relative bg-background shadow-[6px_6px_0_0_#D6D2C8] z-10 rotate-[0.5deg]">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8 md:mb-10 text-center sm:text-left break-words">Why Neha Enterprises?</h2>
          <div className="space-y-6 md:space-y-8">
            {[
              { title: "All-in-One Printing", text: "We handle everything from small leaflets to massive billboards under one roof.", color: "bg-primary" },
              { title: "High Quality", text: "Using premium inks and materials to ensure every print is crisp, vibrant, and durable.", color: "bg-secondary" },
              { title: "Quick Delivery", text: "We understand your deadlines and prioritize efficient production without compromising quality.", color: "bg-yellow" },
              { title: "Experienced Team", text: "Guided by 25+ years of leadership, our team brings unmatched expertise to every project.", color: "bg-primary" },
              { title: "Reliable Service", text: "Transparent pricing and consistent communication make us your trusted printing partner.", color: "bg-secondary" },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 md:gap-6 items-start">
                <div className={`mt-1 w-6 h-6 md:w-8 md:h-8 flex items-center justify-center shrink-0 border-2 border-foreground ${item.color} text-background shadow-print-sm ${idx % 2 === 0 ? "-rotate-[2deg]" : "rotate-[1deg]"}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-2">{item.title}</h3>
                  <p className="text-base md:text-lg font-medium text-foreground/80 leading-snug">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* PROCESS                                                 */}
      {/* ═══════════════════════════════════════════════════════ */}
      <Section className="bg-background pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden">
        {/* Process heading */}
        <div className="w-full text-center mb-14 md:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-center break-words px-4">
            The Print Process
          </h2>
        </div>
        <div className="grid grid-cols-1 items-start justify-center md:grid-cols-3 gap-12 md:gap-10 max-w-5xl mx-auto relative pt-2">
          <div className="hidden md:block absolute top-10 left-8 right-8 h-[2px] bg-foreground z-0" />
          {[
            { step: "01", title: "Design", text: "Submit your files or work with our in-house layout specialists.", color: "text-cyan" },
            { step: "02", title: "Print", text: "We calibrate presses and run proofs to guarantee exact colors.", color: "text-magenta" },
            { step: "03", title: "Deliver", text: "Finished products are securely packaged and shipped on time.", color: "text-yellow" },
          ].map((process, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center px-2">
              <div className={`w-16 h-16 rounded-none border-2 border-foreground bg-background flex items-center justify-center text-xl font-bold mb-6 ${process.color} shadow-print-sm`}>
                {process.step}
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-tighter">{process.title}</h3>
              <p className="text-muted-foreground font-medium max-w-sm">{process.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* CTA                                                     */}
      {/* ═══════════════════════════════════════════════════════ */}
      <Section className="bg-muted text-foreground py-20 md:py-40" container={false}>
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
