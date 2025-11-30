import Navigation from "@/components/navigation"
import Hero from "@/components/sections/hero"
import ValueProposition from "@/components/sections/value-proposition"
import HowItWorks from "@/components/sections/how-it-works"
import Industries from "@/components/sections/industries"
import EcoFriendly from "@/components/sections/eco-friendly"
import Testimonials from "@/components/sections/testimonials"
import CTA from "@/components/sections/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <ValueProposition />
      <HowItWorks />
      <Industries />
      <EcoFriendly />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
