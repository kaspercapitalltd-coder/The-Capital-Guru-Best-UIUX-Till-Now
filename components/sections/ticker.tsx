"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"

const indices = [
  { name: "NIFTY 50", value: "22,540.25", change: "+0.85%", up: true },
  { name: "BANKNIFTY", value: "48,210.50", change: "+1.24%", up: true },
  { name: "SENSEX", value: "74,120.30", change: "-0.15%", up: false },
  { name: "FINNIFTY", value: "21,450.80", change: "+0.95%", up: true },
  { name: "MIDCPNIFTY", value: "10,845.60", change: "+1.50%", up: true },
]

export function Ticker() {
  const tickerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!tickerRef.current) return
    const content = tickerRef.current
    
    // Auto-scrolling ticker with GSAP
    const totalWidth = content.scrollWidth / 2
    
    gsap.to(content, {
      x: -totalWidth,
      ease: "none",
      duration: 30,
      repeat: -1,
    })
  }, [])

  return (
    <div className="w-full bg-[#03040B] border-y border-white/5 py-3 overflow-hidden flex relative z-20">
       <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#03040B] to-transparent z-10" />
       <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#03040B] to-transparent z-10" />
       
       <div ref={tickerRef} className="flex whitespace-nowrap">
         {[...indices, ...indices, ...indices].map((item, i) => (
           <div key={i} className="flex items-center space-x-3 px-8 border-r border-white/5 last:border-0">
             <span className="font-semibold text-sm tracking-wide text-white/80">{item.name}</span>
             <span className="font-mono text-sm">{item.value}</span>
             <span className={`flex items-center text-xs font-medium ${item.up ? 'text-brand-green' : 'text-red-500'}`}>
               {item.up ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
               {item.change}
             </span>
           </div>
         ))}
       </div>
    </div>
  )
}
