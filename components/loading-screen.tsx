"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time for initial experience
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
        >
          {/* Ambient Background Effects */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,rgba(5,5,5,0)_50%)] animate-[pulse_4s_ease-in-out_infinite]" />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative flex flex-col items-center"
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="relative w-20 h-20 sm:w-28 sm:h-28">
                <div className="absolute inset-0 bg-brand-gold/20 blur-[40px] rounded-full animate-pulse" />
                <img 
                  src="https://i.ibb.co/bR8bDCp5/122151.png" 
                  alt="The Capital Guru" 
                  className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                />
                
                {/* Cinematic Shine line */}
                <motion.div 
                  initial={{ x: "-100%", opacity: 0 }}
                  animate={{ x: "100%", opacity: 1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                  className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/20 to-transparent w-[50%] h-[150%] -skew-x-[20deg]"
                  style={{ mixBlendMode: "overlay" }}
                />
              </div>
              
              <div className="flex flex-col items-start border-l border-white/10 pl-6 py-2">
                <span className="font-display text-2xl sm:text-4xl font-medium tracking-[0.2em] text-white uppercase leading-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">The Capital</span>
                <span className="font-display text-2xl sm:text-4xl font-light tracking-[0.2em] text-brand-gold uppercase leading-tight drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">Guru</span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="flex items-center space-x-3"
            >
              <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-brand-gold/50" />
              <span className="font-display tracking-[0.3em] text-brand-gold/80 text-xs sm:text-sm uppercase font-medium">Initializing</span>
              <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-brand-gold/50" />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
