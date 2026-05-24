"use client"

import { motion } from "motion/react"
import { AlertCircle, XOctagon, Clock, TrendingDown } from "lucide-react"

const problems = [
  { icon: AlertCircle, title: "Emotional Execution", desc: "Entering trades based on FOMO or revenge trading after a stoploss hits." },
  { icon: Clock, title: "Delayed Entries", desc: "Relying on lagging indicators or fake gurus resulting in late entries and trapped capital." },
  { icon: TrendingDown, title: "Poor Risk Management", desc: "Risking 50% of capital on a single option trade without a defined exit strategy." },
  { icon: XOctagon, title: "Lack of Discipline", desc: "No structured setup. Trading every move instead of waiting for high-probability setups." },
]

export function Problem() {
  return (
    <section className="py-24 relative bg-[#020202] border-y border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.02)_0%,rgba(2,2,2,0)_70%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-widest shadow-[0_0_15px_rgba(239,68,68,0.1)] mb-6">
              The Reality
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-medium leading-[1.15] tracking-tight mb-6">
              Retail Traders Burn Capital For The <span className="text-red-400 filter drop-shadow-[0_0_10px_rgba(239,68,68,0.3)]">Exact Same Reasons.</span>
            </h2>
            <p className="text-lg text-white/50 font-light leading-relaxed mb-8">
              The market is not random. It is an algorithmic transfer of wealth from the undisciplined to the disciplined. Without a structured execution system, you exist merely to provide liquidity for institutions.
            </p>
          </motion.div>

          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4 sm:gap-6">
            {problems.map((prob, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-panel p-6 sm:p-8 bg-[#090A10] border border-white/5 hover:border-red-500/30 hover:bg-[#0D0A0A] hover:shadow-[0_0_30px_rgba(239,68,68,0.05)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1A0F0F] flex items-center justify-center mb-6 border border-red-500/20">
                  <prob.icon className="w-5 h-5 text-red-500/80" />
                </div>
                <h3 className="text-lg font-medium text-white/90 tracking-wide mb-3">{prob.title}</h3>
                <p className="text-sm text-white/40 font-light leading-relaxed">{prob.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
