import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t-2 border-foreground bg-foreground text-background py-16">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        <div className="md:col-span-2 space-y-4">
          <Link href="/" className="font-bold text-2xl tracking-tighter uppercase flex items-center gap-3">
            <div className="grid grid-cols-2 gap-0.5 w-7 h-7 shrink-0">
              <div className="bg-cyan w-full h-full" />
              <div className="bg-magenta w-full h-full" />
              <div className="bg-yellow w-full h-full" />
              <div className="bg-background w-full h-full" />
            </div>
            Neha Enterprises
          </Link>
          <p className="text-background/80 max-w-sm font-medium mt-4">
            A Complete Solution of All Printing Works. Dedicated to quality and precision for over 25 years.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4 text-primary">Company</h3>
          <ul className="space-y-3 font-medium text-sm text-background/80">
            <li><Link href="/about" className="hover:text-background transition-colors hover:underline underline-offset-4">About Us</Link></li>
            <li><Link href="/services" className="hover:text-background transition-colors hover:underline underline-offset-4">Services</Link></li>
            <li><Link href="/portfolio" className="hover:text-background transition-colors hover:underline underline-offset-4">Portfolio</Link></li>
            <li><Link href="/contact" className="hover:text-background transition-colors hover:underline underline-offset-4">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4 text-cyan uppercase tracking-widest">Contact</h3>
          <ul className="space-y-3 font-medium text-sm text-background/80">
            <li>G-92/27, Laxmi Park, Nangloi, Delhi - 110041</li>
            <li>indrasen1979@gmail.com</li>
            <li>9582913332, 9599504645</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
