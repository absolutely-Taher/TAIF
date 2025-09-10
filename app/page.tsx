import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Statistics } from "@/components/landing/statistics"
import { CallToAction } from "@/components/landing/call-to-action"
import { Footer } from "@/components/landing/footer"
import { Header } from "@/components/landing/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background" dir="auto">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Statistics />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
