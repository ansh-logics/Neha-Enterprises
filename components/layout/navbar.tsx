"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b-2 border-foreground bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-tighter uppercase flex items-center gap-3 transition-transform hover:scale-[1.02]" onClick={() => setIsOpen(false)}>
            <div className="grid grid-cols-2 gap-0.5 w-7 h-7 shrink-0">
              <div className="bg-cyan w-full h-full" />
              <div className="bg-magenta w-full h-full" />
              <div className="bg-yellow w-full h-full" />
              <div className="bg-foreground w-full h-full" />
            </div>
            <span className="leading-none">Neha Enterprises</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-bold text-sm uppercase tracking-widest">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-primary transition-colors hover:-translate-y-0.5 inline-block">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button asChild size="sm" className="hidden md:inline-flex">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="md:hidden border-2 border-foreground rounded-none"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu — Rendered as a portal-like sibling outside header to prevent z-index conflicts */}
      {isOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-[9999] bg-background flex flex-col md:hidden">
          {/* Mobile Nav Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b-2 border-foreground shrink-0">
            <Link href="/" className="font-bold text-xl tracking-tighter uppercase flex items-center gap-3" onClick={() => setIsOpen(false)}>
              <div className="grid grid-cols-2 gap-0.5 w-7 h-7 shrink-0">
                <div className="bg-cyan w-full h-full" />
                <div className="bg-magenta w-full h-full" />
                <div className="bg-yellow w-full h-full" />
                <div className="bg-foreground w-full h-full" />
              </div>
              <span className="leading-none">Neha Enterprises</span>
            </Link>
            <Button
              variant="outline"
              size="icon"
              className="border-2 border-foreground rounded-none"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col flex-1 justify-center px-8 gap-2">
            {NAV_LINKS.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between border-b-2 border-foreground/10 py-6 font-black text-4xl uppercase tracking-tighter text-foreground hover:text-primary transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-foreground/20 font-bold text-base uppercase tracking-widest group-hover:text-primary transition-colors">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="px-8 py-8 border-t-2 border-foreground shrink-0">
            <Button asChild size="lg" className="w-full text-lg rounded-none border-2 border-foreground shadow-print">
              <Link href="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
