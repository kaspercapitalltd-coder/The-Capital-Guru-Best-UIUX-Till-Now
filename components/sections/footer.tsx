"use client"

import { Mail, MessageCircle, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#020202] pt-24 pb-12 relative z-20 overflow-hidden text-center">
      {/* Subtle gold divider line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        {/* Centered Monogram & Text */}
        <div className="flex items-center justify-center gap-5 mb-10 pointer-events-none">
          <div className="relative group inline-flex items-center justify-center">
            <div className="absolute inset-0 bg-brand-gold/10 blur-2xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
            <img src="https://i.ibb.co/bR8bDCp5/122151.png" alt="The Capital Guru" className="w-14 h-14 sm:w-16 sm:h-16 object-contain relative z-10 drop-shadow-[0_0_20px_rgba(212,175,55,0.4)] group-hover:drop-shadow-[0_0_30px_rgba(212,175,55,0.6)] transition-all duration-500" />
          </div>
          <div className="flex flex-col items-start text-left border-l border-white/10 pl-5 py-1">
             <span className="font-display text-xl sm:text-2xl font-medium tracking-[0.2em] text-white uppercase leading-snug">The Capital</span>
             <span className="font-display text-xl sm:text-2xl font-light tracking-[0.2em] text-brand-gold uppercase leading-snug">Guru</span>
          </div>
        </div>
        <p className="text-white/50 max-w-xl mx-auto mb-14 font-light leading-relaxed">
          India's Premium Trading Intelligence Platform. Providing structured execution, disciplined parameters, and high-probability F&O setups.
        </p>

        {/* Links Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 border-y border-white/5 py-12 mb-12">
          {/* Support */}
          <div className="flex flex-col items-center">
            <h4 className="font-semibold mb-6 text-brand-gold tracking-widest text-sm uppercase">Support & Access</h4>
            <ul className="space-y-4 flex flex-col items-center">
              <li>
                <a href="mailto:mahir@thecapitalguru.net" className="text-sm text-white/60 hover:text-brand-gold flex items-center transition-colors font-light">
                  <Mail className="w-4 h-4 mr-2 opacity-70" /> mahir@thecapitalguru.net
                </a>
              </li>
              <li>
                <a href="https://t.me/TheCapitalGuruSupport" target="_blank" rel="noreferrer" className="text-sm text-white/60 hover:text-brand-gold flex items-center transition-colors font-light">
                  <img src="https://i.ibb.co/LdJbkpTR/TELEGRAM.png" alt="Telegram" className="w-4 h-4 mr-2 rounded-full opacity-70" /> @TheCapitalGuruSupport
                </a>
              </li>
              <li>
                <a href="tel:+919106713107" className="text-sm text-white/60 hover:text-brand-gold flex items-center transition-colors font-light">
                  <Phone className="w-4 h-4 mr-2 opacity-70" /> +91 9106713107
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col items-center">
            <h4 className="font-semibold mb-6 text-brand-gold tracking-widest text-sm uppercase">Legal & Compliance</h4>
            <ul className="space-y-4 flex flex-col items-center">
              <li><a href="#" className="text-sm text-white/60 hover:text-brand-gold transition-colors font-light">Risk Disclaimer</a></li>
              <li><a href="#" className="text-sm text-white/60 hover:text-brand-gold transition-colors font-light">Terms & Conditions</a></li>
              <li><a href="#" className="text-sm text-white/60 hover:text-brand-gold transition-colors font-light">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-white/60 hover:text-brand-gold transition-colors font-light">Refund Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center text-xs text-white/30 space-y-4">
          <p className="max-w-3xl text-center font-light leading-relaxed">
             Trading involves substantial risk and is not suitable for every investor. Past performance is not indicative of future results. Information provided is for educational purposes only. All trading decisions are solely the responsibility of the user. We do not guarantee profits or assured returns.
          </p>
          <p className="tracking-wide uppercase mt-4">&copy; {new Date().getFullYear()} The Capital Guru. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
