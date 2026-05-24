"use client"

import { motion } from "motion/react"
import * as Accordion from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

const faqs = [
  { q: "Is this for beginners?", a: "This platform is built for serious traders who understand basic F&O mechanics. If you don't know what a Call or Put option is, we recommend building baseline knowledge first. If you know the basics and struggle with discipline and entries, this is exactly for you." },
  { q: "Do you guarantee profits?", a: "No. Anyone guaranteeing profits in the stock market is lying to you. We guarantee a structured framework, high-probability execution setups, and disciplined risk management. Trading involves risk." },
  { q: "How are the setups delivered?", a: "Once you secure your Premium Access, you'll receive an exclusive invite to our private Telegram execution channel. Setups are delivered in real-time with Entry, Stoploss, and Target parameters." },
  { q: "How much capital is required?", a: "We recommend a minimum trading capital of ₹25,000 to safely trade our setups with proper risk management and position sizing." },
  { q: "Do you provide algorithmic or API trading?", a: "Currently, our intelligence is delivered for manual execution to aid trader autonomy and discipline. We provide the intelligence, you execute." },
]

export function FAQ() {
  return (
    <section id="faq" className="py-24 relative bg-[#03040B] border-t border-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-medium mb-4">Intelligence <span className="gradient-text">Briefing.</span></h2>
          <p className="text-white/50">Clarity before execution.</p>
        </motion.div>

        <Accordion.Root type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <Accordion.Item key={i} value={`item-${i}`} className="glass-panel overflow-hidden border-white/5 data-[state=open]:border-white/20 transition-colors">
              <Accordion.Header>
                <Accordion.Trigger className="flex flex-1 items-center justify-between py-5 px-6 font-medium transition-all hover:text-brand-gold [&[data-state=open]>svg]:rotate-180 text-left w-full">
                  {faq.q}
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-300 text-white/40" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <div className="pb-5 px-6 text-white/50 leading-relaxed">
                  {faq.a}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
