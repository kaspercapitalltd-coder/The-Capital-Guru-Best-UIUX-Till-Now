"use client"

import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Cta() {
  return (
    <section className="py-32 relative bg-brand-black overflow-hidden flex items-center justify-center border-y border-white/5">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-gold/10 rounded-full blur-[150px] opacity-60 mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 z-10 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, ease: "easeOut" }}
        >
           <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tight mb-8 drop-shadow-2xl">
             The Market Rewards <br className="hidden md:block"/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4D068] via-[#FFDF73] to-[#D4AF37] filter drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">Disciplined Execution.</span>
           </h2>
           <p className="text-xl md:text-2xl text-white/50 font-light max-w-2xl mx-auto mb-14 leading-relaxed">
             Stop providing liquidity to institutions. Join elite traders building generational consistency through structured risk and intelligent mapping.
           </p>

           <Button size="lg" className="h-16 px-10 text-lg group bg-brand-gold hover:bg-brand-gold-rich text-black shadow-[0_0_40px_rgba(212,175,55,0.3)] hover:shadow-[0_0_60px_rgba(212,175,55,0.5)] border-none transition-all duration-500 font-semibold relative overflow-hidden rounded-[14px]" asChild>
             <a href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" target="_blank" rel="noreferrer" className="flex items-center">
               <span className="relative z-10 uppercase tracking-widest text-sm">Request Elite Access</span>
               <ArrowUpRight className="ml-3 w-5 h-5 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
             </a>
           </Button>
        </motion.div>
      </div>
    </section>
  )
}
