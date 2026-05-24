"use client"

import { motion } from "motion/react"
import { ArrowRight, Smartphone, Zap, MonitorPlay } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DhanReferral() {
  return (
    <section className="py-24 relative bg-brand-black border-y border-white/5 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-brand-gold/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-4 mb-8">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-xs font-semibold uppercase tracking-widest shadow-[0_0_15px_rgba(212,175,55,0.15)]">
                Preferred Brokerage Partner
              </div>
              <img src="https://i.ibb.co/nNhyz92S/dhan-logo.jpg" alt="Dhan Logo" className="h-8 rounded object-contain opacity-80" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-medium mb-6 leading-[1.1] tracking-tight">
              Execute With <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-gold-rich filter drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">Zero Friction.</span>
            </h2>
            <p className="text-lg text-white/50 mb-12 font-light leading-relaxed max-w-lg">
              Institutional-grade entries require institutional-grade speed. We exclusively recommend Dhan for executing our high-probability setups due to their superior API stability, seamless options chain, and deep TradingView integration.
            </p>

            <div className="space-y-8 mb-14">
              {[
                { icon: Zap, title: "Latency-Free Execution", desc: "Never miss a breakout. Execute trades the exact second our signal drops." },
                { icon: MonitorPlay, title: "Deep TradingView Native", desc: "Pro-level analytics and charting integrated directly into your terminal." },
                { icon: Smartphone, title: "Options-First Architecture", desc: "Custom margin tools, live greeks, and a dedicated options builder." }
              ].map((feat, i) => (
                <div key={i} className="flex items-start group">
                  <div className="w-12 h-12 rounded-xl bg-[#090A10] flex items-center justify-center shrink-0 mr-5 border border-white/5 group-hover:border-brand-gold/40 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-300">
                    <feat.icon className="w-5 h-5 text-white/40 group-hover:text-brand-gold transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white/90 text-lg mb-1">{feat.title}</h4>
                    <p className="text-sm text-white/40 font-light leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="h-14 px-8 rounded-xl bg-gradient-to-r from-[#111] to-[#1A1A1A] border border-brand-gold/30 hover:border-brand-gold text-white font-medium tracking-wide shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-500 overflow-hidden relative group">
              <a href="https://invite.dhan.co/?join=MAHI56" target="_blank" rel="noreferrer" className="flex items-center">
                <span className="relative z-10">Open Dhan Account</span> <ArrowRight className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
              </a>
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full flex items-center justify-center lg:justify-end"
          >
             {/* Abstract Phone Mockup Presentation */}
             <div className="relative w-[300px] h-[600px] bg-[#0A0D18] rounded-[40px] border-[8px] border-[#131109] shadow-2xl overflow-hidden shadow-brand-gold/10">
                <div className="absolute top-0 inset-x-0 h-6 bg-[#1E2536] rounded-b-xl w-40 mx-auto" /> {/* Notch */}
                {/* Simulated UI */}
                <div className="p-6 pt-12 h-full flex flex-col">
                  <div className="flex justify-between items-center mb-8">
                     <div className="w-10 h-10 bg-white/10 rounded-full" />
                     <div className="w-24 h-4 bg-white/10 rounded-full" />
                  </div>
                  <div className="w-full h-32 bg-gradient-to-br from-brand-gold/20 to-transparent rounded-2xl mb-6 border border-white/5 p-4 flex flex-col justify-end">
                     <p className="text-[10px] text-white/50 mb-1">Portfolio Value</p>
                     <p className="text-2xl font-semibold font-mono">₹ 14,52,400</p>
                  </div>
                  <div className="space-y-4 flex-grow">
                     {[1,2,3,4].map(i => (
                        <div key={i} className="w-full flex justify-between items-center p-3 rounded-xl bg-white/5">
                           <div className="flex items-center">
                              <div className="w-8 h-8 rounded bg-brand-gold/20 mr-3" />
                              <div>
                                 <div className="w-16 h-3 bg-white/20 rounded mb-2" />
                                 <div className="w-10 h-2 bg-white/10 rounded" />
                              </div>
                           </div>
                           <div className="animate-pulse w-12 h-4 bg-brand-green/20 rounded" />
                        </div>
                     ))}
                  </div>
                </div>
             </div>
             {/* Floating Elements */}
             <div className="absolute top-1/4 right-0 w-32 h-32 glass-panel -z-10 translate-x-12 translate-y-12 rotate-12 opacity-50 blur-sm" />
             <div className="absolute bottom-1/4 -left-8 w-40 h-24 glass-panel -z-10 -translate-x-4 -rotate-6 opacity-70" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
