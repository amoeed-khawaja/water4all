"use client"

import { Droplets, Target, Leaf, Users } from "lucide-react"

const features = [
  {
    icon: Droplets,
    title: "Free Distribution Network",
    description:
      "Reach thousands of people by distributing water bottles at no cost to end consumers. Pure accessibility meets brand exposure.",
    color: "text-primary",
  },
  {
    icon: Target,
    title: "High-Visibility Advertising",
    description:
      "Every bottle is a mini-billboard in hand. Your ad gets seen multiple times daily in high-traffic environments.",
    color: "text-primary",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Options",
    description:
      "Choose biodegradable bottles that align with sustainable brand values. Premium environmental responsibility.",
    color: "text-accent",
  },
  {
    icon: Users,
    title: "Targeted Demographics",
    description: "Reach students, fitness enthusiasts, professionals, and event attendees where they gather most.",
    color: "text-primary",
  },
]

export default function ValueProposition() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Why Water4All?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We revolutionize how brands connect with their audience through physical presence and strategic
            distribution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={i}
                className="group bg-gradient-to-br from-white to-muted border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:border-primary/50"
              >
                <div className={`${feature.color} mb-4 transform group-hover:scale-110 transition-transform`}>
                  <Icon size={32} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
