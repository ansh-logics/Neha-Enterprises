import { Section } from "@/components/layout/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function About() {
  return (
    <div className="flex flex-col w-full">
      {/* Editorial Header */}
      <Section className="bg-background text-foreground border-b-2 border-foreground py-16 md:py-32 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8 relative z-10 mx-4 sm:mx-0 p-8 md:p-12 border-2 border-foreground shadow-[6px_6px_0_0_#D6D2C8] bg-foreground text-background -rotate-[0.5deg]">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter break-words">
            About NEHA ENTERPRISES
          </h1>
          <p className="text-xl md:text-3xl font-bold max-w-2xl mx-auto leading-snug">
            A Complete Solution of All Printing Works
          </p>
        </div>
      </Section>

      {/* The Timeline / Story Blocks */}
      <Section className="bg-muted overflow-hidden border-b-2 border-foreground">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="space-y-6 text-center sm:text-left">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter break-words">The <br className="hidden md:block"/> Foundation</h2>
            <div className="w-24 h-2 bg-foreground mx-auto sm:mx-0"></div>
            <p className="text-lg sm:text-xl font-medium leading-relaxed">
              With over 25 years of industry experience, Neha Enterprises is a name you can trust for precision, quality, and exceptional service. Led by Indrasen Sharma, we combine decades of expertise with modern printing technology to deliver results that exceed expectations.
            </p>
            <p className="text-lg sm:text-xl font-medium leading-relaxed">
              Whether it&apos;s a small personal project or a large-scale corporate order, we handle every job with the same dedication to perfection. Our commitment is to bring your visions to life with absolute craft and care.
            </p>
          </div>
          <div className="relative min-h-[350px] sm:min-h-[500px] border-2 border-foreground bg-primary p-6 mt-8 sm:mt-0 flex flex-col items-center justify-center rotate-[1.5deg] shadow-[4px_4px_0_0_#111] overflow-hidden group">
             <Image src="/images/vintage_studio.png" alt="Vintage Print Studio" fill className="object-cover opacity-60 mix-blend-multiply transition-transform duration-700 group-hover:scale-105" />
             <div className="w-3/4 h-3/4 bg-background/95 backdrop-blur-sm border-2 border-foreground flex flex-col items-center justify-center p-8 text-center -rotate-[1deg] relative z-10 shadow-[4px_4px_0_0_#111]">
                <span className="font-black text-4xl sm:text-5xl uppercase tracking-tighter text-foreground mb-4">Est. 1998</span>
                <span className="font-bold text-sm uppercase tracking-widest text-foreground/50 border-t-2 border-foreground/10 pt-4">First Edition</span>
             </div>
          </div>
        </div>
      </Section>

      {/* Mission & Values */}
      <Section className="bg-background border-b-2 border-foreground overflow-hidden">
        <div className="text-center mb-10 md:mb-16 px-4">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter break-words">Core <br className="md:hidden"/> Values</h2>
          <p className="text-foreground font-bold uppercase tracking-wider mt-3 md:mt-4 text-base md:text-lg max-w-xl mx-auto opacity-70">The principles that guide every print run.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-0">
          {[
            { title: "Precision", text: "Zero tolerance for misalignment. We measure twice, print once, and scrutinize every detail." },
            { title: "Craftsmanship", text: "Printing is an art. We combine traditional techniques with modern technology to deliver the best of both worlds." },
            { title: "Reliability", text: "Deadlines matter. When we commit to a delivery date, we stick to it. No excuses, just results." }
          ].map((value, i) => (
            <Card key={i} className={`transition-transform border-2 border-foreground bg-background shadow-print hover:shadow-print-sm hover:translate-y-1 ${i === 1 ? 'rotate-[0.5deg]' : ''} ${i === 2 ? '-rotate-[0.5deg]' : ''}`}>
              <CardHeader className="border-b-2 border-foreground/10">
                <div className="text-5xl font-black text-foreground/10 mb-2">0{i+1}</div>
                <CardTitle className="text-xl sm:text-2xl font-black uppercase tracking-tight">{value.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-foreground font-medium">
                  {value.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-muted overflow-hidden px-4 md:px-8">
        <div className="max-w-4xl mx-auto border-2 border-foreground p-8 md:p-16 relative bg-background shadow-[6px_6px_0_0_#D6D2C8] mt-8 mb-8 z-10 rotate-[0.5deg]">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8 md:mb-10 text-center sm:text-left break-words">Why Neha Enterprises?</h2>
          <div className="space-y-6 md:space-y-8">
            {[
              { title: "All-in-One Printing", text: "We handle everything from small leaflets to massive billboards under one roof.", color: "bg-primary" },
              { title: "High Quality", text: "Using premium inks and materials to ensure every print is crisp, vibrant, and durable.", color: "bg-secondary" },
              { title: "Quick Delivery", text: "We understand your deadlines and prioritize efficient production without compromising quality.", color: "bg-background" },
              { title: "Experienced Team", text: "Guided by 25+ years of leadership, our team brings unmatched expertise to every project.", color: "bg-primary" },
              { title: "Reliable Service", text: "Transparent pricing and consistent communication make us your trusted printing partner.", color: "bg-secondary" },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 md:gap-6 items-start">
                <div className={`mt-1 w-6 h-6 md:w-8 md:h-8 flex items-center justify-center shrink-0 border-2 border-foreground ${item.color} text-background shadow-print-sm ${idx % 2 === 0 ? '-rotate-[2deg]' : 'rotate-[1deg]'}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-2">{item.title}</h3>
                  <p className="text-base md:text-lg font-medium text-foreground/80 leading-snug">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  )
}
