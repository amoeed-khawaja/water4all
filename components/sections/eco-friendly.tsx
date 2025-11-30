"use client"

import { Leaf } from "lucide-react"

export default function EcoFriendly() {
  return (
    <section className="py-20 bg-gradient-to-r from-accent/10 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-3">
              <Leaf className="text-accent" size={32} />
              <h2 className="text-4xl font-bold text-foreground">Eco-Friendly Commitment</h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Choose our premium biodegradable bottles to reduce environmental impact while maximizing brand visibility.
              Every bottle distributed represents a commitment to sustainability.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-sm flex-shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">100% Biodegradable Materials</h4>
                  <p className="text-muted-foreground text-sm">Eco-conscious packaging breaks down naturally.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-sm flex-shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Reduced Carbon Footprint</h4>
                  <p className="text-muted-foreground text-sm">Sustainable production and distribution methods.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-sm flex-shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Certified Sustainable</h4>
                  <p className="text-muted-foreground text-sm">Meets international environmental standards.</p>
                </div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground italic">
              Upgrade to biodegradable bottles for just ₹20 more per bottle.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative h-96 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-l from-accent/30 to-transparent rounded-3xl blur-2xl"></div>
            <div className="relative">
              <div className="bg-gradient-to-br from-accent to-accent/50 rounded-2xl w-80 h-96 flex items-center justify-center shadow-2xl overflow-hidden">
                <img
                  src="/biodegradable-eco-friendly-water-bottles-green-sus.jpg"
                  alt="Eco-friendly biodegradable bottles"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
