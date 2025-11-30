"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-muted flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`space-y-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              ✨ Revolutionary Advertising Model
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Hydrate People.{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Advertise Smarter.
              </span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed">
              Water4All turns every sip into valuable brand exposure by placing your ads directly on water bottles
              distributed free across universities, events, gyms, and more.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-4 rounded-full hover:bg-secondary transition-all hover:shadow-lg font-semibold flex items-center justify-center gap-2 group">
                  Place Your Ad
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/about">
                <button className="w-full sm:w-auto border-2 border-primary text-primary px-8 py-4 rounded-full hover:bg-primary/5 transition-all font-semibold">
                  Partner With Us
                </button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-primary">50K+</p>
                <p className="text-sm text-muted-foreground">Bottles Distributed</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-primary">100+</p>
                <p className="text-sm text-muted-foreground">Partner Venues</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-primary">2M+</p>
                <p className="text-sm text-muted-foreground">Ad Impressions</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div
            className={`relative h-96 md:h-full flex items-center justify-center ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl blur-2xl"></div>
            <div className="relative">
              <div className="bg-white rounded-2xl aspect-auto w-full max-w-sm flex items-center justify-center shadow-xl overflow-hidden">
                <img
                  src="/water-bottles-with-ad-wrappers-brand-labels.jpg"
                  alt="Multiple branded water bottles with Daraz.pk, Adidas, and whey protein ads on scenic mountain background"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
