import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { Ticker } from "@/components/sections/ticker"
import { SocialProof } from "@/components/sections/social-proof"
import { Problem } from "@/components/sections/problem"
import { Solution } from "@/components/sections/solution"
import { Performance } from "@/components/sections/performance"
import { Pricing } from "@/components/sections/pricing"
import { DhanReferral } from "@/components/sections/dhan-referral"
import { Testimonials } from "@/components/sections/testimonials"
import { FAQ } from "@/components/sections/faq"
import { Cta } from "@/components/sections/cta"
import { RiskDisclosure } from "@/components/sections/risk-disclosure"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Ticker />
        <SocialProof />
        <Problem />
        <Solution />
        <Performance />
        <Pricing />
        <DhanReferral />
        <Testimonials />
        <FAQ />
        <Cta />
        <RiskDisclosure />
      </main>
      <Footer />
    </>
  )
}
