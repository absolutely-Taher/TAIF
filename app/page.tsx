import { Hero } from "@/components/landing/hero"
import { HeroContent } from "@/components/landing/hero-content"
import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Statistics } from "@/components/landing/statistics"
import { CallToAction } from "@/components/landing/call-to-action"
import { Footer } from "@/components/landing/footer"
import { Header } from "@/components/landing/header"
import { PatternBackground } from "@/components/landing/pattern-background"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background" dir="auto">
      <Header />
      <PatternBackground>
        <main>
          <Hero />
          <HeroContent />
          <Features />
          <HowItWorks />
          <Statistics />
          <CallToAction />
        </main>
        <Footer />
      </PatternBackground>
    </div>
  )
}
