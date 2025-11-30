"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-lg z-50 border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">W</span>
            </div>
            <span className="font-bold text-lg text-foreground hidden sm:inline">Water4All</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/advertisers" className="text-foreground hover:text-primary transition-colors">
              For Advertisers
            </Link>
            <Link href="/pricing" className="text-foreground hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-full hover:bg-secondary transition-all hover:shadow-lg font-medium">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3 animate-fade-in-up">
            <Link href="/about" className="block text-foreground hover:text-primary transition-colors py-2">
              About
            </Link>
            <Link href="/advertisers" className="block text-foreground hover:text-primary transition-colors py-2">
              For Advertisers
            </Link>
            <Link href="/pricing" className="block text-foreground hover:text-primary transition-colors py-2">
              Pricing
            </Link>
            <Link href="/contact" className="block text-foreground hover:text-primary transition-colors py-2">
              Contact
            </Link>
            <button className="w-full bg-primary text-primary-foreground px-6 py-2 rounded-full hover:bg-secondary transition-all font-medium">
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
