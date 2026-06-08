/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Play, ArrowRight, ShieldCheck, Sparkles, Award } from "lucide-react";

export default function HeroSection() {
  const handleScrollToPortfolio = () => {
    const el = document.getElementById("portfolio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 overflow-hidden">
      {/* Soft Champagne & Velvet Cinematic Vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/45 pointer-events-none" />

      {/* Floating high-society details (Simulated fine mechanical camera dials) */}
      <div className="absolute top-[35%] left-[8%] md:left-[12%] opacity-15 pointer-events-none hidden sm:block">
        <div className="border border-gold-400/30 rounded-full w-24 h-24 flex items-center justify-center p-1 animate-[spin_50s_linear_infinite]">
          <div className="border border-dashed border-gold-300/40 rounded-full w-full h-full flex items-center justify-center">
            <span className="font-mono text-[7px] text-gold-200">8K • DCI • RAW</span>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-[30%] right-[8%] md:right-[12%] opacity-15 pointer-events-none hidden sm:block">
        <div className="flex flex-col gap-1 items-end font-mono text-[8px] tracking-[0.3em] text-gold-400">
          <div className="flex items-center gap-1.5">
            <Award className="w-3 h-3 text-gold-400/70" />
            <span>BEST EDITING - LUX FEST '25</span>
          </div>
          <span>SHUTTER INDEX: 180.0°</span>
        </div>
      </div>

      {/* Hero Central Block */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Supreme Golden Core Tag */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-400/25 bg-gold-400/5 mb-8 backdrop-blur-[5px]"
        >
          <Sparkles className="w-3 h-3 text-gold-400 animate-pulse" />
          <span className="font-mono text-[9px] tracking-[0.35em] text-[#F7E7B5] uppercase font-semibold">
            LUXURY CREATIVE DIRECTION
          </span>
        </motion.div>

        {/* Cinematic Master Brand Typography */}
        <h1 className="font-display font-medium text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.16em] mb-8 flex flex-col leading-none">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/95"
          >
            MEHEDI
          </motion.span>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-3 md:gap-5 mt-4"
          >
            <div className="h-[1px] w-6 sm:w-12 md:w-20 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="text-gold-gradient text-3xl sm:text-5xl md:text-6xl tracking-[0.25em] font-light">
              VANCE
            </span>
            <div className="h-[1px] w-6 sm:w-12 md:w-20 bg-gradient-to-l from-transparent to-gold-400" />
          </motion.div>
        </h1>

        {/* Minimal Sophisticated Editorial Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 1.4, delay: 0.5 }}
          className="max-w-2xl font-sans text-xs sm:text-sm font-light text-slate-300 tracking-[0.15em] leading-relaxed mb-14 uppercase"
        >
          Creating Visual Experiences That Leave A Lasting Impression
        </motion.p>

        {/* Luxurious CTA Button "Explore Portfolio" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.7 }}
          className="relative"
        >
          {/* Subtle Backlight Glow for the Button */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 opacity-20 blur-md group-hover:opacity-40 transition-opacity duration-700" />

          <button
            id="explore-portfolio-btn"
            onClick={handleScrollToPortfolio}
            className="relative group px-14 py-4.5 rounded-full border border-gold-400/40 hover:border-gold-300 transition-all duration-700 bg-gradient-to-r from-[#0d0d0d] via-[#1a1505] to-[#0d0d0d] overflow-hidden cursor-pointer shadow-[0_4px_30px_rgba(212,175,55,0.1)] hover:shadow-[0_4px_40px_rgba(212,175,55,0.25)]"
          >
            {/* Dynamic Gold Shine Sweep Line */}
            <span className="absolute inset-x-0 top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-gold-100/35 to-transparent skew-x-[-25deg] animate-[shine_4s_infinite] pointer-events-none" 
              style={{
                animation: "shineSweep 4.5s ease-in-out infinite",
              }}
            />

            <style>{`
              @keyframes shineSweep {
                0% { transform: translateX(-200%); }
                30%, 100% { transform: translateX(300%); }
              }
            `}</style>
            
            {/* Metallic light sheen backdrop for luxury watch vibe */}
            <span className="absolute inset-0 bg-gold-400/[0.02] group-hover:bg-gold-400/[0.04] transition-colors duration-500" />

            <div className="relative flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#F7E7B5] group-hover:text-white transition-colors duration-500">
                Explore Portfolio
              </span>
              <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1.5 transition-transform duration-500" />
            </div>
          </button>
        </motion.div>
      </div>

      {/* Exquisite Scroll down hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ delay: 1.3, duration: 1.2 }}
        onClick={handleScrollToPortfolio}
        className="absolute bottom-10 flex flex-col items-center gap-2.5 cursor-pointer group z-10"
      >
        <span className="font-mono text-[8px] tracking-[0.35em] uppercase text-white/50 group-hover:text-gold-300 transition-colors duration-300">
          JOURNAL BRIEF
        </span>
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5 hover:border-gold-400 transition-colors duration-300"
        >
          <div className="w-1 h-2 rounded-full bg-gold-400 animate-pulse" />
        </motion.div>
      </motion.div>
    </section>
  );
}
