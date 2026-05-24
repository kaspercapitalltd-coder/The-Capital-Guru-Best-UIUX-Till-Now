"use client"

import { motion } from "motion/react"
import { Check, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "2 Weeks Elite Access",
    price: "₹1,799",
    duration: "14 Days",
    desc: "Entry Into Elite Access.",
    features: [
      "Elite Telegram Access",
      "NSE & BSE F&O Setups",
      "Structured Entries & Targets",
      "Risk Management Levels",
      "Market Execution Alerts",
      "Premium Community Access",
      "Beginner-Friendly Access"
    ],
    highlight: false,
    tag: "STARTER ACCESS"
  },
  {
    name: "Monthly Elite Access",
    price: "₹3,299",
    duration: "Monthly",
    desc: "Perfect for testing our execution framework.",
    features: [
      "Access to Elite Telegram Channel",
      "Daily Pre-Market Analysis",
      "High-Prob F&O Entry/Exits",
      "Live Risk Management Updates"
    ],
    highlight: false,
    tag: "MOST CHOSEN"
  },
  {
    name: "6 Months Elite Access",
    price: "₹15,999",
    duration: "6 Months",
    desc: "Serious traders looking for consistency.",
    features: [
      "Everything in Monthly",
      "1-on-1 Portfolio Reviews",
      "Advanced Setup Breakdowns",
      "Priority VIP Support",
      "Save ₹3,795 annually"
    ],
    highlight: true,
    tag: "MOST POPULAR"
  },
  {
    name: "12 Months Elite Access",
    price: "₹26,999",
    duration: "12 Months",
    desc: "Institutional commitment for maximum results.",
    features: [
      "Everything in 6 Months",
      "Direct WhatsApp Access to Founders",
      "Exclusive Offline Meetups",
      "Masterclass Library Access",
      "Save ₹12,589 annually"
    ],
    highlight: false,
    tag: "BEST VALUE"
  }
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative bg-brand-black">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[150px] opacity-40 mix-blend-screen pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-medium mb-6">Invest In Your <span className="gradient-text-gold">Edge.</span></h2>
          <p className="text-lg text-white/50">One high-probability trade often covers the investment. Stop paying the market through undisciplined losses, start investing in structured intelligence.</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 items-stretch pt-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-3xl p-[1px] ${plan.highlight ? 'bg-gradient-to-b from-brand-gold to-brand-gold-rich/20 transform lg:-translate-y-4' : 'bg-gradient-to-b from-white/10 to-white/5'}`}
            >
              {plan.tag && (
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${plan.highlight ? 'bg-gradient-to-r from-brand-gold to-brand-gold-rich text-black shadow-lg shadow-brand-gold/30' : 'bg-[#1a1a1a] border border-white/20 text-white shadow-lg'}`}>
                  {plan.tag}
                </div>
              )}
              <div className={`h-full rounded-[23px] bg-[#090A10] p-8 flex flex-col relative overflow-hidden backdrop-blur-sm ${plan.highlight ? 'shadow-[0_0_50px_rgba(212,175,55,0.15)] bg-gradient-to-b from-[#090A10] to-[#14120A]' : ''}`}>
                
                {/* Luxury Insignia Watermark */}
                <div className="absolute -right-8 -bottom-8 opacity-[0.03] w-64 h-64 pointer-events-none rotate-[-15deg] mix-blend-screen transition-transform duration-700 group-hover:scale-110">
                  <img src="https://i.ibb.co/bR8bDCp5/122151.png" alt="" className="w-full h-full object-contain" />
                </div>
                
                {/* Top Corner Badge for Elite Feel */}
                <div className="absolute top-4 right-4 opacity-40">
                  <img src="https://i.ibb.co/bR8bDCp5/122151.png" alt="" className="w-6 h-6 object-contain" />
                </div>

                <div className="mb-6 relative z-10">
                  <h3 className="text-xl font-medium text-white mb-2">{plan.name}</h3>
                  <p className="text-sm text-white/50">{plan.desc}</p>
                </div>
                <div className="mb-8 relative z-10">
                  <span className="text-4xl font-display font-medium text-white tracking-tight">{plan.price}</span>
                  <span className="text-white/40 font-light"> / {plan.duration}</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-grow relative z-10">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className={`w-5 h-5 mr-3 shrink-0 ${plan.highlight ? 'text-brand-gold drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]' : 'text-brand-gold/60'}`} />
                      <span className="text-sm text-white/70 font-light">{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  asChild 
                  size="lg" 
                  className={`w-full mt-auto relative overflow-hidden z-10 transition-all duration-500 h-14 ${plan.highlight ? 'bg-brand-gold hover:bg-brand-gold-rich text-black font-semibold shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.5)]' : 'bg-[#151515] border border-white/10 text-white font-medium hover:bg-[#202020] hover:border-brand-gold/30'}`}
                >
                  <a href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" target="_blank" rel="noreferrer" className="flex items-center justify-center">
                    {plan.highlight && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shine_1.5s_ease-in-out_infinite]" />}
                    <span className="relative z-10 uppercase tracking-widest text-xs">GET ELITE ACCESS</span>
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
