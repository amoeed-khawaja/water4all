"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Zap, BarChart3, Users, QrCode, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Advertisers() {
  return (
    <main>
      <Navigation />

      {/* Hero */}
      <section className="min-h-screen bg-gradient-to-b from-white to-muted pt-32 pb-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center space-y-6 animate-fade-in-up max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Advertise to{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Thousands Daily
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Reach engaged audiences at universities, gyms, events, and corporate venues with your brand message.
            </p>
            <div className="pt-4">
              <Link href="/contact">
                <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full hover:bg-secondary transition-all hover:shadow-lg font-semibold flex items-center justify-center gap-2 group mx-auto">
                  Start Your Campaign
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Advertise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16">Why Advertise with Water4All?</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "High Engagement", desc: "Physical, in-hand presence creates lasting impression" },
              { icon: BarChart3, title: "Measurable Results", desc: "Track impressions and campaign performance" },
              { icon: Users, title: "Targeted Reach", desc: "Students, fitness enthusiasts, professionals" },
              { icon: QrCode, title: "Interactive Elements", desc: "QR codes, social media links, event tracking" },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  className="space-y-4 p-8 bg-gradient-to-br from-white to-muted rounded-2xl border border-border hover:border-primary/50 transition-all"
                >
                  <Icon className="text-primary" size={40} />
                  <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Advertising Formats */}
      <section className="py-20 bg-gradient-to-b from-muted to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16">Advertising Formats</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Full-Wrap Label</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Maximum visibility with custom designs covering the entire bottle wrapper. Perfect for brand launches
                and major campaigns.
              </p>
              <ul className="space-y-2">
                {["Custom branding", "Full color printing", "Your exact design"].map((item, i) => (
                  <li key={i} className="flex gap-3 items-center">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-8 aspect-square flex items-center justify-center">
              <img
                src="/water-bottle-with-colorful-ad-wrap-label-branding.jpg"
                alt="Full-wrap label"
                className="w-48 h-48 object-cover rounded-lg"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl p-8 aspect-square flex items-center justify-center order-2 md:order-1">
              <img
                src="/water-bottle-with-qr-code-interactive-elements.jpg"
                alt="QR code integration"
                className="w-48 h-48 object-cover rounded-lg"
              />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <h3 className="text-2xl font-bold text-foreground">QR Code & Interactive</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Engage consumers directly through interactive elements. Link to your website, social media, or exclusive
                offers.
              </p>
              <ul className="space-y-2">
                {["QR codes", "Social links", "Offer tracking"].map((item, i) => (
                  <li key={i} className="flex gap-3 items-center">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Case Scenarios */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16">Campaign Scenarios</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "University Campaign",
                desc: "Distribute 5,000 bottles across campus dormitories and student centers",
                stats: "~50K impressions/month",
              },
              {
                title: "Gym Sponsorship",
                desc: "Partner with 20 gyms for 1,000 bottles per location",
                stats: "~80K impressions/month",
              },
              {
                title: "Event Sponsorship",
                desc: "Prominent placement at major conferences and festivals",
                stats: "~100K impressions/event",
              },
            ].map((scenario, i) => (
              <div
                key={i}
                className="p-8 bg-gradient-to-br from-white to-muted rounded-2xl border border-border hover:shadow-lg transition-all"
              >
                <h3 className="text-xl font-semibold text-foreground mb-3">{scenario.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{scenario.desc}</p>
                <div className="bg-primary/10 text-primary px-4 py-2 rounded-full inline-block font-semibold text-sm">
                  {scenario.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">Ready to Launch Your Campaign?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="w-full sm:w-auto bg-white text-primary px-8 py-4 rounded-full hover:bg-primary-foreground transition-all font-semibold">
                Get Started Today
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

      <Footer />
    </main>
  )
}
