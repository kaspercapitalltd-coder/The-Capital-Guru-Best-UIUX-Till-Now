"use client"

import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"

const trades = [
  { script: "BANKNIFTY 48500 CE", type: "LONG", entry: "245", exit: "318", return: "+29%", date: "Today" },
  { script: "NIFTY 22800 PE", type: "SHORT", entry: "110", exit: "152", return: "+38%", date: "Yesterday" },
  { script: "RELIANCE 2900 CE", type: "LONG", entry: "45", exit: "61", return: "+35%", date: "2 Days Ago" },
  { script: "SENSEX 74000 PE", type: "SHORT", entry: "185", exit: "228", return: "+23%", date: "3 Days Ago" },
  { script: "BANKNIFTY 48700 PE", type: "SHORT", entry: "132", exit: "176", return: "+33%", date: "4 Days Ago" },
  { script: "FINNIFTY 23500 CE", type: "LONG", entry: "96", exit: "124", return: "+21%", date: "5 Days Ago" },
]

export function Performance() {
  return (
    <section id="performance" className="py-24 relative bg-brand-black border-y border-white/5">
      <div className="absolute left-0 bottom-0 w-1/2 h-1/2 bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-display font-medium mb-4">Market <span className="gradient-text-gold">Intelligence.</span></h2>
            <p className="text-white/50 text-lg font-light">Structured execution with disciplined risk management.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center space-x-6 sm:space-x-10"
          >
            <div>
              <div className="text-xs sm:text-sm text-white/50 mb-1 uppercase tracking-wider font-medium">Avg RR Ratio</div>
              <div className="text-xl sm:text-2xl font-medium font-mono text-white">1:2.6</div>
            </div>
            <div>
              <div className="text-xs sm:text-sm text-white/50 mb-1 uppercase tracking-wider font-medium">Avg Monthly Net Perf.</div>
              <div className="text-xl sm:text-2xl font-medium font-mono text-brand-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">+18.4%<span className="text-sm font-sans ml-1 text-white/40">*</span></div>
            </div>
          </motion.div>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs text-white/40 font-light mb-10 text-right md:-mt-8"
        >
          * Performance varies based on execution, risk management, and market conditions.
        </motion.p>

        <div className="overflow-x-auto pb-6">
          <table className="w-full text-left min-w-[800px] border-collapse">
            <thead>
              <tr className="border-b border-brand-gold/20 text-xs text-brand-gold uppercase tracking-widest font-medium bg-[#0A0A0A]/50">
                <th className="py-4 pl-6 font-medium rounded-tl-xl">Asset / Contract</th>
                <th className="py-4 font-medium">Market Bias</th>
                <th className="py-4 font-medium">Tactical Entry</th>
                <th className="py-4 font-medium">Exit Zone</th>
                <th className="py-4 font-medium text-right pr-6 rounded-tr-xl">Result</th>
              </tr>
            </thead>
            <tbody className="bg-[#050505] border border-white/5">
              {trades.map((trade, i) => (
                <motion.tr 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="border-b border-white/5 hover:bg-[#0A0A0A] transition-colors group"
                >
                  <td className="py-5 pl-6">
                    <div className="font-semibold text-base tracking-wide text-white/90">{trade.script}</div>
                  </td>
                  <td className="py-5">
                    <span className={`px-2.5 py-1 text-[10px] font-bold tracking-widest rounded uppercase ${trade.type === 'LONG' ? 'bg-brand-green/10 text-brand-green border border-brand-green/20' : 'bg-[#1A1A1A] text-white border border-white/20'}`}>
                      {trade.type}
                    </span>
                  </td>
                  <td className="py-5 font-mono text-white/60 text-sm">₹ {trade.entry}</td>
                  <td className="py-5 font-mono text-white/90 text-sm">₹ {trade.exit}</td>
                  <td className="py-5 pr-6 text-right">
                    <span className="inline-flex items-center text-brand-gold font-medium font-mono text-base tracking-wide drop-shadow-[0_0_8px_rgba(212,175,55,0.2)] group-hover:drop-shadow-[0_0_15px_rgba(212,175,55,0.8)] transition-all duration-500">
                       {trade.return} <ArrowUpRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500" />
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          <div className="w-full h-2 rounded-b-xl bg-gradient-to-r from-brand-gold/10 via-brand-gold/20 to-brand-gold/10"></div>
        </div>
      </div>
    </section>
  )
}
