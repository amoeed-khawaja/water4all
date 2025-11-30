"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Users, Target, TrendingUp } from "lucide-react"

export default function About() {
  return (
    <main>
      <Navigation />

      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-b from-white to-muted pt-32 pb-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center space-y-6 animate-fade-in-up max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Our{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Mission</span>
            </h1>
            <p className="text-2xl text-muted-foreground leading-relaxed">
              Providing hydration to all while enabling brands to advertise smarter through direct, memorable consumer
              engagement.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 animate-slide-in-left">
              <h2 className="text-4xl font-bold text-foreground">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe everyone deserves access to clean, refreshing water. We also believe brands should connect
                with their audience in authentic, memorable ways. Water4All bridges these two beliefs by creating a
                win-win ecosystem.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our mission is to revolutionize the advertising landscape by making it more accessible, direct, and
                impactful for businesses of all sizes.
              </p>
            </div>

            <div className="space-y-6 animate-slide-in-right">
              <h2 className="text-4xl font-bold text-foreground">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We envision a world where hydration is freely available to all, and where advertising is genuinely
                appreciated rather than intrusive. Where every bottle becomes a brand touchpoint, and every sip is an
                ad.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                By 2025, Water4All will be the world's leading physical advertising network, distributing millions of
                bottles across every continent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 bg-gradient-to-b from-muted to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Impact</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: TrendingUp, value: "500K+", label: "Bottles Distributed" },
              { icon: Users, value: "250+", label: "Brand Partners" },
              { icon: Target, value: "15M+", label: "Total Impressions" },
              { icon: TrendingUp, value: "45+", label: "Venues Active" },
            ].map((stat, i) => {
              const Icon = stat.icon
              return (
                <div
                  key={i}
                  className="text-center space-y-4 p-8 bg-white rounded-2xl border border-border hover:shadow-lg transition-all"
                >
                  <Icon className="text-primary mx-auto" size={40} />
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-foreground">Built by Passionate Innovators</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our team brings together expertise from marketing, manufacturing, logistics, and sustainability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {["🧑‍💼 Founder & CEO", "👩‍💻 VP Product", "👨‍🔬 Chief Sustainability Officer"].map((role, i) => (
              <div
                key={i}
                className="text-center space-y-4 p-8 bg-gradient-to-br from-white to-muted rounded-2xl border border-border"
              >
                <div className="text-6xl">
                  {role.charAt(0) === "🧑" ? "🧑‍💼" : role.charAt(0) === "👩" ? "👩‍💻" : "👨‍🔬"}
                </div>
                <p className="text-lg font-semibold text-foreground">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
