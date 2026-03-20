import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex flex-col w-full">
      <Section className="bg-foreground text-background pb-12 pt-16 md:pt-24 border-b-2 border-foreground" container={false}>
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tighter mb-4 md:mb-6 break-words">
            Get In <span className="text-primary italic font-light inline-block rotate-[2deg] origin-bottom-left -ml-2">Touch.</span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold max-w-2xl text-background/80 leading-snug">
            Whether you need a quick quote or a comprehensive consultation, we are ready to listen.
          </p>
        </div>
      </Section>

      <Section className="bg-background overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="border-2 border-foreground p-6 md:p-10 bg-muted shadow-print mx-4 sm:mx-0 -rotate-[0.5deg]">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase mb-6 md:mb-8 break-words text-foreground">Write Us</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground">Full Name</label>
                  <Input placeholder="John Doe" className="bg-background border-2 border-foreground rounded-none shadow-print-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground">Email Address</label>
                  <Input type="email" placeholder="john@example.com" className="bg-background border-2 border-foreground rounded-none shadow-print-sm" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground">Phone</label>
                  <Input type="tel" placeholder="(555) 123-4567" className="bg-background border-2 border-foreground rounded-none shadow-print-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground">Service Required</label>
                  <select className="flex h-10 w-full rounded-none border-2 border-foreground bg-background px-3 py-1 text-sm text-foreground shadow-print-sm outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 font-medium">
                    <option>Magazine Printing</option>
                    <option>Book Publishing</option>
                    <option>Packaging</option>
                    <option>Custom Merch</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground">Project Details</label>
                <textarea 
                  className="flex min-h-[120px] w-full rounded-none border-2 border-foreground bg-background px-3 py-2 text-sm text-foreground shadow-print-sm outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 resize-y font-medium"
                  placeholder="Tell us about quantities, paper preferences, and deadlines..."
                />
              </div>
              <Button size="lg" className="w-full text-lg mt-4 shadow-print hover:shadow-print-sm hover:-translate-y-0 rounded-none border-2 border-foreground active:translate-y-1 bg-foreground text-background rotate-[0.5deg]">
                Submit Request
              </Button>
            </form>
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter mb-8">Studio Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary border-2 border-foreground flex items-center justify-center shrink-0 text-background shadow-print-sm -rotate-[2deg]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg uppercase tracking-widest text-foreground">Registered Office</h3>
                    <p className="font-medium text-lg mt-1">G-92/27, Laxmi Park, Nangloi<br />Delhi - 110041</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary border-2 border-foreground flex items-center justify-center shrink-0 text-background shadow-print-sm rotate-[1deg]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg uppercase tracking-widest text-foreground">Works</h3>
                    <p className="font-medium text-lg mt-1">B-95/2 First Floor, Naraina Phase-1<br />New Delhi - 110028</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary border-2 border-foreground flex items-center justify-center shrink-0 text-background shadow-print-sm -rotate-[1deg]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg uppercase tracking-widest text-foreground">Phone</h3>
                    <p className="font-medium text-lg mt-1">9582913332 / 9599504645</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-background border-2 border-foreground flex items-center justify-center shrink-0 text-foreground shadow-print-sm rotate-[1.5deg]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg uppercase tracking-widest text-foreground">Email</h3>
                    <p className="font-medium text-lg mt-1 break-all">indrasen1979@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-64 border border-border bg-muted overflow-hidden group rounded-sm">
              <div className="absolute inset-0 flex items-center justify-center bg-muted/50 transition-colors group-hover:bg-muted/80">
                 <div className="bg-background border border-border px-4 py-2 font-semibold text-sm text-muted-foreground tracking-widest shadow-sm rounded-sm">
                   Map Visualization Area
                 </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}
