"use client"

import { motion } from "motion/react"
import { CheckCircle2, Shield, Crosshair, BarChart } from "lucide-react"

const features = [
  { icon: Crosshair, title: "High-Probability Setups", desc: "We filter out market noise and only execute when edge conditions are met." },
  { icon: Shield, title: "Strict Risk Parameters", desc: "Pre-defined stoplosses prevent catastrophic capital wipeouts." },
  { icon: BarChart, title: "Market Timing", desc: "Understanding algorithmic shifts and institutional order flow levels." },
]

export function Solution() {
  return (
    <section id="system" className="py-32 relative bg-brand-black">
      {/* Visual background element */}
      <div className="absolute right-0 top-1/4 w-1/2 h-1/2 bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-xs font-semibold uppercase tracking-wider mb-6">
            The Paradigm Shift
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium mb-6">
             A Structured Trading <span className="gradient-text-gold">Intelligence System.</span>
          </h2>
          <p className="text-lg text-white/60">
            We don't provide "sure-shot tips" or guarantees. We provide clinical, structured execution parameters based on market behavior.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative p-[1px] rounded-2xl bg-gradient-to-b from-white/15 to-transparent overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="bg-brand-black/90 backdrop-blur-xl rounded-2xl p-8 h-full flex flex-col justify-start">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-6 border border-brand-gold/20">
                  <feat.icon className="w-6 h-6 text-brand-gold" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feat.title}</h3>
                <p className="text-white/50 leading-relaxed mb-6 flex-grow">{feat.desc}</p>
                
                <ul className="space-y-3 mt-auto border-t border-white/5 pt-6 relative z-10">
                  {i === 0 && (
                    <>
                      <li className="flex items-start text-sm text-white/50 font-light">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold mr-3 mt-0.5 shrink-0 opacity-80" />
                        <span>Proprietary order flow mapping</span>
                      </li>
                      <li className="flex items-start text-sm text-white/50 font-light">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold mr-3 mt-0.5 shrink-0 opacity-80" />
                        <span>Volume clustering confirmation</span>
                      </li>
                      <li className="flex items-start text-sm text-white/50 font-light">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold mr-3 mt-0.5 shrink-0 opacity-80" />
                        <span>Key institutional resistance zones</span>
                      </li>
                    </>
                  )}
                  {i === 1 && (
                    <>
                      <li className="flex items-start text-sm text-white/50 font-light">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold mr-3 mt-0.5 shrink-0 opacity-80" />
                        <span>Pre-calculated position sizing</span>
                      </li>
                      <li className="flex items-start text-sm text-white/50 font-light">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold mr-3 mt-0.5 shrink-0 opacity-80" />
                        <span>Hard stoploss execution mapping</span>
                      </li>
                      <li className="flex items-start text-sm text-white/50 font-light">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold mr-3 mt-0.5 shrink-0 opacity-80" />
                        <span>Trailing logic to protect profits</span>
                      </li>
                    </>
                  )}
                  {i === 2 && (
                    <>
                      <li className="flex items-start text-sm text-white/50 font-light">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold mr-3 mt-0.5 shrink-0 opacity-80" />
                        <span>Liquidity grab anticipation</span>
                      </li>
                      <li className="flex items-start text-sm text-white/50 font-light">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold mr-3 mt-0.5 shrink-0 opacity-80" />
                        <span>Session specific volatile windows</span>
                      </li>
                      <li className="flex items-start text-sm text-white/50 font-light">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold mr-3 mt-0.5 shrink-0 opacity-80" />
                        <span>Macro-economic timing filters</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
