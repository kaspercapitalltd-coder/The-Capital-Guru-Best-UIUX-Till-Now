"use client"

import { motion } from "motion/react"
import { Quote } from "lucide-react"

const testimonials = [
  { text: "Previously I was blowing up accounts by revenge trading. The Capital Guru gave me the precise stoploss parameters and entry frameworks to protect capital and grow steadily.", author: "Rahul D.", tag: "Elite Member" },
  { text: "The pre-market analysis alone is worth more than the yearly fee. It sets the exact bias for the day and stops me from taking random trades against the trend.", author: "Vikram S.", tag: "Annual Member" },
  { text: "I've tried 15+ telegram groups. This is the only one structured like an actual trading desk. Pure execution, no noise, no guaranteed return scams.", author: "Amit P.", tag: "Elite Member" },
]

export function Testimonials() {
  return (
    <section className="py-24 relative bg-brand-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.05)_0,rgba(5,5,5,0)_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl md:text-4xl font-display font-medium mb-16 text-center">Traders Built on <span className="gradient-text-gold">Discipline.</span></h2>
        
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel p-8 relative isolate"
            >
              <Quote className="absolute top-6 left-6 w-8 h-8 text-white/5 -z-10" />
              <p className="text-white/80 leading-relaxed mb-8 relative z-10">"{test.text}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-gold to-brand-gold-rich flex items-center justify-center font-bold text-black border border-brand-gold/50 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                  {test.author.charAt(0)}
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-white/90">{test.author}</div>
                  <div className="text-xs text-brand-gold">{test.tag}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
