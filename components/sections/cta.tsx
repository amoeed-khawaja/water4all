"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground leading-tight">
          Ready to Turn Sips Into Sales?
        </h2>
        <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
          Join hundreds of brands reaching thousands of people through Water4All. Let's start your campaign today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link href="/contact">
            <button className="w-full sm:w-auto bg-white text-primary px-8 py-4 rounded-full hover:bg-primary-foreground transition-all hover:shadow-lg font-semibold flex items-center justify-center gap-2 group">
              Get Started Now
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href="/pricing">
            <button className="w-full sm:w-auto border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white/10 transition-all font-semibold">
              View Pricing
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
