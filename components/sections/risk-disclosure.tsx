"use client"

import { AlertTriangle } from "lucide-react"
import { motion } from "motion/react"

export function RiskDisclosure() {
  return (
    <section className="py-16 bg-brand-black border-y border-white/5 relative z-10">
       <div className="absolute inset-0 bg-gradient-to-b from-brand-gold/5 to-transparent opacity-20 pointer-events-none" />
       
       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-8 md:p-10 border border-brand-gold/20 relative overflow-hidden group shadow-[0_0_40px_rgba(212,175,55,0.05)] bg-[#0A0A0A]"
          >
             <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-brand-gold to-brand-gold-rich" />
             <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-gold/10 rounded-full blur-[100px] opacity-40 pointer-events-none" />
             
             <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                <div className="w-12 h-12 rounded-full bg-[#1A1A1A] flex items-center justify-center shrink-0 border border-brand-gold/30 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
                   <AlertTriangle className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                   <h3 className="text-xl font-display font-medium text-white mb-3 tracking-wide">Regulatory & Risk Disclosure</h3>
                   <p className="text-sm text-white/50 leading-relaxed mb-4 font-light">
                     Trading in Futures & Options involves substantial market risk. Past performance does not guarantee future results. The Capital Guru provides educational market insights and structured trading intelligence. All trading decisions are solely the responsibility of the user.
                   </p>
                   <p className="text-sm text-brand-gold/80 font-medium tracking-wide">
                     We do not guarantee profits or assured returns.
                   </p>
                </div>
             </div>
          </motion.div>
       </div>
    </section>
  )
}
