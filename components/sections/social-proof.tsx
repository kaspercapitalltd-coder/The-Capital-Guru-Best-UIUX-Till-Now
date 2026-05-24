"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView } from "motion/react"
import { Activity, Users, Target, ShieldCheck } from "lucide-react"

const metrics = [
  { icon: Activity, label: "Market Experience", prefix: "", value: 7, suffix: "+ Years", decimals: 0 },
  { icon: Users, label: "Active Members", prefix: "", value: 480, suffix: "+", decimals: 0 },
  { icon: Target, label: "Combined Community Profit Shared By Members", prefix: "₹", value: 3, suffix: "Cr+", decimals: 0 },
  { label: "Core Focus", value: "NSE & BSE F&O", isString: true, strValue: "NSE & BSE F&O", icon: ShieldCheck },
]

function CountUp({ value, prefix = "", suffix = "", decimals = 0, isString = false, strValue = "" }: any) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  useEffect(() => {
    if (isInView && !isString) {
      let start = 0
      const duration = 2000
      let startTime: number | null = null

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / duration, 1)
        const easeProgress = 1 - Math.pow(1 - progress, 4)
        
        setCount(start + (value - start) * easeProgress)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, value, isString])

  if (isString) {
    return <span ref={ref}>{strValue}</span>
  }

  return (
    <span ref={ref}>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export function SocialProof() {
  return (
    <section className="py-20 relative overflow-hidden bg-brand-black border-y border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05)_0,rgba(5,5,5,0)_70%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
          {metrics.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel p-6 sm:p-8 text-center flex flex-col items-center group hover:bg-[#0A0A0A] hover:border-brand-gold/30 transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)]"
            >
              <div className="w-12 h-12 rounded-full bg-[#1A1A1A] border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-brand-gold/50 transition-transform shadow-inner">
                <stat.icon className="w-6 h-6 text-brand-gold/80" />
              </div>
              <div className="text-2xl sm:text-3xl font-display font-medium tracking-tight mb-2 text-white">
                <CountUp 
                  value={stat.value} 
                  prefix={stat.prefix} 
                  suffix={stat.suffix} 
                  decimals={stat.decimals} 
                  isString={stat.isString} 
                  strValue={stat.strValue} 
                />
              </div>
              <div className="text-xs sm:text-sm text-white/50 font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
