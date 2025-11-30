"use client"

const industries = [
  {
    name: "Fitness & Gyms",
    icon: "💪",
    description: "Reach health-conscious consumers at their most motivated moments.",
  },
  {
    name: "University Campuses",
    icon: "🎓",
    description: "Connect with students during peak activity hours on campus grounds.",
  },
  {
    name: "Events & Exhibitions",
    icon: "🎪",
    description: "Maximum visibility at conferences, festivals, and trade shows.",
  },
  {
    name: "Corporate Offices",
    icon: "🏢",
    description: "Target professionals during their work day and community events.",
  },
  {
    name: "Weddings & Celebrations",
    icon: "💒",
    description: "Memorable brand presence at high-value social gatherings.",
  },
  {
    name: "Community Gatherings",
    icon: "👥",
    description: "Local presence at community centers, markets, and public events.",
  },
]

export default function Industries() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Industries We Serve</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Strategic placement across diverse venues ensures your brand reaches the right audience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, i) => (
            <div
              key={i}
              className="group bg-gradient-to-br from-white to-muted border border-border rounded-2xl p-8 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-5xl mb-4 group-hover:scale-125 transition-transform">{industry.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{industry.name}</h3>
              <p className="text-muted-foreground leading-relaxed">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
