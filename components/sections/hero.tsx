"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { motion } from "motion/react"
import { ArrowRight, BarChart3, Activity, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !gridRef.current) return

    // Simple parallax effect for grid background
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const xPos = (clientX / window.innerWidth - 0.5) * 20
      const yPos = (clientY / window.innerHeight - 0.5) * 20

      gsap.to(gridRef.current, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out",
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden">
      {/* Cinematic Backgrounds */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="absolute inset-0 bg-[#020202]" />
        
        {/* Ambient Dark Radiance */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.03)_0%,rgba(2,2,2,0)_60%)]" />

        {/* Monogram Watermark */}
        <div className="absolute right-[-15%] top-[5%] md:top-[0%] opacity-[0.02] mix-blend-screen w-[1000px] h-[1000px] animate-[pulse_12s_ease-in-out_infinite]">
          <img src="https://i.ibb.co/bR8bDCp5/122151.png" alt="" className="w-full h-full object-contain drop-shadow-[0_0_120px_rgba(212,175,55,1)] blur-[3px]" />
        </div>

        {/* Glow effect */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[140px] opacity-30 mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#E2C76A]/5 rounded-full blur-[180px] opacity-20 mix-blend-screen" />
        
        {/* Soft Grid */}
        <div 
          ref={gridRef}
          className="absolute inset-[-10%] w-[120%] h-[120%] bg-[linear-gradient(to_right,#d4af3703_1px,transparent_1px),linear-gradient(to_bottom,#d4af3703_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_20%,transparent_100%)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-16 lg:gap-8 items-center w-full">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl pt-4"
        >
          <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-black/40 border border-brand-gold/10 mb-8 backdrop-blur-xl shadow-[0_0_20px_rgba(212,175,55,0.05)] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-gold/5 to-transparent w-[200%] -translate-x-full animate-[shine_3s_ease-in-out_infinite]" />
            <span className="flex h-1.5 w-1.5 rounded-full bg-brand-gold animate-pulse shadow-[0_0_5px_rgba(212,175,55,0.8)]" />
            <span className="text-[10px] sm:text-xs font-semibold text-white/70 tracking-[0.2em] uppercase relative z-10">Institutional Grade Intelligence</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-medium tracking-tight mb-8 leading-[1.05] drop-shadow-2xl">
            Trade With Precision.<br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#C9A227] via-[#E2C76A] to-[#D4AF37] filter drop-shadow-[0_0_10px_rgba(212,175,55,0.25)]">Execute With Confidence.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-white/40 mb-12 max-w-lg font-light leading-relaxed">
            India's Premium F&O Trading Intelligence Platform. High-conviction NSE & BSE setups built exclusively for elite, disciplined traders.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 mb-16">
            <Button size="lg" asChild className="group relative overflow-hidden bg-gradient-to-tr from-[#C9A227] via-[#E2C76A] to-[#D4AF37] text-black font-semibold h-14 px-8 rounded-xl shadow-[0_4px_25px_rgba(212,175,55,0.2)] hover:shadow-[0_8px_40px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 transition-all duration-500 border-none">
              <a href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" target="_blank" rel="noreferrer">
                <span className="relative z-10 text-[13px] tracking-widest uppercase">Request Elite Access</span>
                <ArrowRight className="ml-2.5 w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.6)_50%,transparent_75%)] w-[200%] -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild className="h-14 px-8 rounded-xl bg-black/50 border-white/5 hover:bg-white/5 hover:border-brand-gold/30 hover:text-brand-gold transition-colors backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.5)] text-[13px] tracking-widest uppercase font-medium">
              <a href="#performance">View Performance</a>
            </Button>
          </div>

          <div className="flex items-center space-x-8 text-[11px] sm:text-xs text-white/30 uppercase tracking-[0.2em] font-medium">
            <div className="flex items-center"><ShieldCheck className="w-3.5 h-3.5 mr-2 text-brand-gold/50" /> Capital Protection</div>
            <div className="hidden sm:flex items-center"><Activity className="w-3.5 h-3.5 mr-2 text-brand-gold/50" /> Data-Driven Entries</div>
          </div>
        </motion.div>

        {/* Dashboard Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:block hidden"
        >
          <div className="relative w-full aspect-square md:aspect-[4/3] glass-panel p-6 shadow-2xl flex flex-col justify-between overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 to-transparent opacity-50" />
            
            {/* Top Bar */}
            <div className="flex justify-between items-center relative z-10">
               <div>
                  <h3 className="font-semibold text-lg">BANKNIFTY</h3>
                  <p className="text-xs text-white/50">Expiry: 30 MAY</p>
               </div>
               <div className="text-right">
                  <span className="text-brand-green font-mono text-xl font-bold">51,240.50</span>
                  <p className="text-xs text-brand-green flex justify-end items-center"><ArrowRight className="w-3 h-3 -rotate-45 mr-1"/> +1.24%</p>
               </div>
            </div>

            {/* Glowing Chart Simulation */}
            <div className="relative h-48 w-full mt-6 group-hover:scale-105 transition-transform duration-700">
               <svg viewBox="0 0 400 200" className="w-full h-full overflow-visible">
                 <defs>
                   <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                     <stop offset="0%" stopColor="#10B981" stopOpacity="0.4" />
                     <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                   </linearGradient>
                 </defs>
                 <path d="M0,150 C50,140 100,180 150,110 C200,40 250,90 300,60 C350,30 400,20 400,20 L400,200 L0,200 Z" fill="url(#chartGradient)" />
                 <path d="M0,150 C50,140 100,180 150,110 C200,40 250,90 300,60 C350,30 400,20 400,20" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" className="drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
               </svg>

               {/* Target Line */}
               <div className="absolute top-[30px] w-full border-t border-dashed border-brand-green/50 flex justify-end">
                 <span className="text-[10px] text-brand-green bg-brand-green/10 px-1 py-0.5 rounded -mt-2.5 mr-2">Target Hit</span>
               </div>
               <div className="absolute top-[165px] w-full border-t border-dashed border-red-500/50 flex justify-end">
                 <span className="text-[10px] text-red-500 bg-red-500/10 px-1 py-0.5 rounded -mt-2.5 mr-2">Stop Loss</span>
               </div>
            </div>

            {/* Execution Setup */}
            <div className="glass-panel p-4 mt-6 relative z-10 flex items-center justify-between">
               <div>
                  <span className="bg-brand-gold/20 border border-brand-gold/30 text-brand-gold text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider">Tactical Execution</span>
                  <div className="font-semibold mt-2 text-white">NIFTY 23500 CE</div>
               </div>
               <div className="text-right">
                  <div className="text-sm font-medium">RR 1:3.5</div>
                  <div className="text-xs text-white/50">Entry @ 145</div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
