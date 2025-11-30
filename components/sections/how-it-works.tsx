"use client"

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Submit Your Design",
      description: "Share your logo, message, or promotional artwork for the bottle wrapper.",
    },
    {
      number: "02",
      title: "We Print & Wrap",
      description: "Our team prints high-quality labels and wraps them around premium water bottles.",
    },
    {
      number: "03",
      title: "Strategic Distribution",
      description: "Bottles are distributed free at universities, gyms, events, conferences, and corporate venues.",
    },
    {
      number: "04",
      title: "Maximum Reach",
      description: "Thousands see your ad multiple times daily. Every bottle becomes a brand ambassador.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">How Water4All Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to transform your marketing strategy.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              {/* Connector Line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 -right-4 w-8 h-1 bg-gradient-to-r from-primary to-secondary"></div>
              )}

              <div className="space-y-4 relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white font-bold text-2xl group-hover:scale-110 transition-transform">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
