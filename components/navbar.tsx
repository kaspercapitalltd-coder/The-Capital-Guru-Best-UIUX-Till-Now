"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { Button } from "./ui/button"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? "bg-[#020202]/70 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.8)] border-b border-brand-gold/10" : "bg-transparent backdrop-blur-none border-b border-transparent"}`}>
      <div className={`absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent transition-opacity duration-700 ${scrolled ? "opacity-100" : "opacity-0"}`} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#020202]/40 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-[72px]">
          <div className="flex-shrink-0 flex items-center">
            <div className="relative group flex items-center gap-3.5 pl-1">
              <div className="absolute inset-0 bg-brand-gold/10 blur-[20px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <img src="https://i.ibb.co/bR8bDCp5/122151.png" alt="The Capital Guru Monogram" className="w-[42px] h-[42px] object-contain relative z-10 drop-shadow-[0_0_12px_rgba(212,175,55,0.2)] transition-transform duration-700 group-hover:scale-105" />
              <div className="hidden sm:flex items-center border-l border-white/5 pl-3.5 ml-0.5 h-6">
                <span className="font-display text-[15px] tracking-[0.25em] uppercase whitespace-nowrap leading-none pt-0.5">
                  <span className="font-medium text-white/90 group-hover:text-white transition-colors duration-500 drop-shadow-[0_0_10px_rgba(255,255,255,0.05)]">The Capital </span>
                  <span className="font-light text-brand-gold group-hover:text-brand-gold-rich transition-colors duration-500 drop-shadow-[0_0_10px_rgba(212,175,55,0.15)]">Guru</span>
                </span>
              </div>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-10 items-center">
            {["System", "Performance", "Pricing", "FAQ"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-[13px] uppercase tracking-widest font-medium text-white/50 hover:text-white transition-colors relative group py-2">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-gold/80 group-hover:w-full transition-all duration-500 ease-out"></span>
              </a>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center space-x-6">
            <a href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" target="_blank" rel="noreferrer" className="text-[13px] uppercase tracking-widest font-medium text-white/40 hover:text-white transition-colors relative group">
              Login
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white/40 group-hover:w-full transition-all duration-300"></span>
            </a>
            <Button size="sm" asChild className="group relative overflow-hidden bg-gradient-to-tr from-[#C9A227] via-[#E2C76A] to-[#D4AF37] text-black border-none shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] transition-all duration-700 rounded-md h-9 px-5">
              <a href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" target="_blank" rel="noreferrer" className="flex items-center font-semibold">
                <span className="relative z-10 text-xs tracking-wider uppercase">Join Elite</span>
                <ArrowUpRight className="ml-1.5 w-3.5 h-3.5 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.6)_50%,transparent_75%)] w-[200%] -translate-x-full group-hover:animate-[shine_2s_ease-in-out_infinite]" />
              </a>
            </Button>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="relative w-10 h-10 flex items-center justify-center text-white/80 hover:text-brand-gold transition-colors group"
            >
              <div className="absolute inset-0 bg-brand-gold/0 group-hover:bg-brand-gold/10 rounded-full blur-md transition-colors duration-500" />
              <div className="relative flex flex-col justify-between w-5 h-[14px]">
                <span className={`h-[1px] bg-current transform transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'rotate-45 translate-y-[6.5px] w-5' : 'w-5 origin-right'}`} />
                <span className={`h-[1px] bg-current transform transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'opacity-0 translate-x-2' : 'w-4 ml-auto opacity-100'}`} />
                <span className={`h-[1px] bg-current transform transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? '-rotate-45 -translate-y-[6.5px] w-5' : 'w-3 ml-auto origin-right'}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-black border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {["System", "Performance", "Pricing", "FAQ"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-medium text-white/80 hover:text-white"
                >
                  {item}
                </a>
              ))}
              <div className="pt-4 flex flex-col space-y-3">
                <Button className="w-full" size="lg" asChild>
                   <a href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" target="_blank" rel="noreferrer">
                    Join Elite Access
                  </a>
                </Button>
                <Button variant="outline" className="w-full" size="lg" asChild>
                  <a href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" target="_blank" rel="noreferrer">
                    Login
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
