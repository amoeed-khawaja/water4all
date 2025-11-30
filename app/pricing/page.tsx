"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Check } from "lucide-react"
import Link from "next/link"

export default function Pricing() {
  const packages = [
    {
      name: "Starter",
      subtitle: "For Small Events",
      price: "Rs. 30,000",
      description: "Perfect for local events and initial brand testing",
      bottles: "500 bottles",
      perBottle: "Rs. 60/bottle",
      features: [
        "Custom label design",
        "Standard printing quality",
        "Single venue distribution",
        "~5K impressions",
        "Email support",
        "2-week turnaround",
      ],
      highlight: false,
    },
    {
      name: "Business",
      subtitle: "For Gyms & Universities",
      price: "Rs. 120,000",
      description: "Ideal for ongoing brand visibility",
      bottles: "2,000 bottles",
      perBottle: "Rs. 60/bottle",
      features: [
        "Custom label design",
        "Premium printing quality",
        "Multi-venue distribution",
        "QR code integration",
        "~50K impressions/month",
        "Priority support",
        "10-day turnaround",
      ],
      highlight: true,
    },
    {
      name: "Corporate",
      subtitle: "Large-Scale Campaigns",
      price: "Rs. 600,000+",
      description: "Maximum reach and brand impact",
      bottles: "10,000+ bottles",
      perBottle: "Rs. 60/bottle",
      features: [
        "Custom label design",
        "Premium printing quality",
        "Multi-region distribution",
        "QR codes & interactive elements",
        "~500K impressions/month",
        "Dedicated account manager",
        "5-day turnaround",
        "Custom packaging options",
      ],
      highlight: false,
    },
  ]

  return (
    <main>
      <Navigation />

      {/* Hero */}
      <section className="min-h-screen bg-gradient-to-b from-white to-muted pt-32 pb-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center space-y-6 animate-fade-in-up max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Simple, Transparent{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Choose the package that fits your campaign needs. All prices include design, printing, and distribution.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <div
                key={i}
                className={`rounded-2xl border-2 transition-all p-8 flex flex-col ${
                  pkg.highlight
                    ? "border-primary bg-gradient-to-br from-primary/5 to-secondary/5 shadow-xl md:scale-105"
                    : "border-border bg-white"
                }`}
              >
                {pkg.highlight && (
                  <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full inline-block text-sm font-semibold mb-4 w-fit">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold text-foreground mb-1">{pkg.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{pkg.subtitle}</p>

                <div className="mb-6">
                  <p className="text-4xl font-bold text-foreground">{pkg.price}</p>
                  <p className="text-primary font-semibold text-sm mt-1">{pkg.perBottle}</p>
                  <p className="text-muted-foreground text-sm mt-2">{pkg.bottles}</p>
                </div>

                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{pkg.description}</p>

                <Link href="/contact" className="mb-8">
                  <button
                    className={`w-full py-3 rounded-full font-semibold transition-all ${
                      pkg.highlight
                        ? "bg-primary text-primary-foreground hover:bg-secondary"
                        : "border-2 border-primary text-primary hover:bg-primary/5"
                    }`}
                  >
                    Get Started
                  </button>
                </Link>

                <div className="space-y-4 flex-grow">
                  {pkg.features.map((feature, j) => (
                    <div key={j} className="flex gap-3 items-start">
                      <Check size={20} className="text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-gradient-to-b from-muted to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16">Premium Add-Ons</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Biodegradable Bottles",
                price: "+Rs. 10/bottle",
                features: ["Eco-friendly material", "Same quality printing", "Sustainable impact"],
              },
              {
                title: "Custom Packaging",
                price: "+Rs. 3,500",
                features: ["Branded boxes", "Special handling", "Premium unboxing"],
              },
              {
                title: "Analytics Dashboard",
                price: "+Rs. 5,000",
                features: ["Impression tracking", "Engagement metrics", "Real-time reports"],
              },
              {
                title: "Expedited Delivery",
                price: "+Rs. 2,000",
                feature: ["3-day turnaround", "Priority production", "Rush shipping"],
              },
            ].map((addon, i) => (
              <div key={i} className="p-8 bg-white rounded-2xl border border-border hover:shadow-lg transition-all">
                <h3 className="text-xl font-semibold text-foreground mb-2">{addon.title}</h3>
                <p className="text-primary font-bold text-lg mb-4">{addon.price}</p>
                <ul className="space-y-2">
                  {(addon.features || addon.feature).map((item, j) => (
                    <li key={j} className="flex gap-2 items-center text-muted-foreground text-sm">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: "What is the minimum order quantity?",
                a: "Minimum order is 500 bottles for the Starter package. Larger packages have different minimums.",
              },
              {
                q: "How long does production take?",
                a: "Standard turnaround is 2-10 days depending on package. Expedited options available.",
              },
              {
                q: "Can I request custom colors?",
                a: "Yes! Custom colors available. Contact us for color matching and specialty requests.",
              },
              {
                q: "Do you offer payment plans?",
                a: "Payment options available for orders over Rs. 3,00,000. Contact sales for details.",
              },
              {
                q: "Can I track impressions?",
                a: "Analytics dashboard available as add-on. Includes impressions, engagement, and reach data.",
              },
            ].map((item, i) => (
              <div key={i} className="border-b border-border pb-6 last:border-0">
                <h3 className="text-lg font-semibold text-foreground mb-3">{item.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
