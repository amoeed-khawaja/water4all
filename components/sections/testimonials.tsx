"use client"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Marketing Director, TechStart Inc",
    content:
      "Water4All transformed our campus recruitment strategy. We reached 15,000+ students with our brand in just 3 months. The ROI was incredible.",
    avatar: "👩‍💼",
  },
  {
    name: "James Rodriguez",
    role: "Event Organizer, FitFest Conferences",
    content:
      "The distribution was seamless. Our sponsors loved the visibility, and attendees appreciated the free, branded water. Booking again next year!",
    avatar: "👨‍💼",
  },
  {
    name: "Michelle Thompson",
    role: "CEO, GreenBrand Co",
    content:
      "Combining advertising with eco-friendly biodegradable bottles aligned perfectly with our values. Best marketing decision of the year.",
    avatar: "👩‍🔬",
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Trusted by Industry Leaders</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our partners have to say about their Water4All experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-white to-muted border border-border rounded-2xl p-8 hover:shadow-lg hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground italic leading-relaxed">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
