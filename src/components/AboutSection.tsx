/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 md:py-36 px-6 md:px-12 overflow-hidden flex flex-col items-center justify-center">
      {/* Background Soft Golden Flare for luxury setting */}
      <div className="absolute top-[30%] w-[350px] h-[350px] bg-gradient-to-tr from-gold-400/[0.02] to-transparent rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 w-full">
        
        {/* Subtle Category Index Indicator */}
        <div className="flex justify-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="flex items-center gap-2.5"
          >
            <span className="h-[1px] w-8 bg-gold-400/30" />
            <span className="font-mono text-[9px] tracking-[0.45em] text-gold-400 uppercase font-semibold">
              02 // MANIFESTO & PHILOSOPHY
            </span>
            <span className="h-[1px] w-8 bg-gold-400/30" />
          </motion.div>
        </div>

        {/* Elegant Cinematic Glass Viewfinder Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[32px] bg-gradient-to-b from-white/[0.05] via-transparent to-transparent p-10 sm:p-16 md:p-20 border border-white/[0.04] backdrop-blur-[12px] overflow-hidden group shadow-[0_20px_50px_rgba(212,175,55,0.03)] hover:shadow-[0_20px_60px_rgba(212,175,55,0.08)] transition-all duration-700 premium-gold-shine"
        >
          {/* Authentic Metallic Corner Markers representing absolute visual alignment */}
          <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-gold-400/30 group-hover:border-gold-400/60 transition-colors duration-700" />
          <div className="absolute top-8 right-8 w-6 h-6 border-t border-r border-gold-400/30 group-hover:border-gold-400/60 transition-colors duration-700" />
          <div className="absolute bottom-8 left-8 w-6 h-6 border-b border-l border-gold-400/30 group-hover:border-gold-400/60 transition-colors duration-700" />
          <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-gold-400/30 group-hover:border-gold-400/60 transition-colors duration-700" />

          {/* Subtlest Central Focus Viewfinder Reticle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15 pointer-events-none text-gold-400 font-mono text-[9px]">
            [ + ]
          </div>

          <div className="flex flex-col items-center">
            {/* The 3-5 lines luxury editing creed */}
            <blockquote className="text-center font-display text-xl sm:text-2xl md:text-3xl tracking-[0.1em] leading-[1.65] text-slate-100 max-w-3xl font-light">
              “I transform ideas into <span className="text-gold-gradient font-medium">cinematic visual experiences</span> through storytelling, editing, motion graphics, and creative direction.”
            </blockquote>

            {/* Custom metadata separator bar */}
            <div className="w-16 h-[1px] bg-gold-400/45 my-10" />

            {/* Premium service parameters */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[9px] font-mono tracking-[0.35em] text-white/45 uppercase text-center font-medium">
              <span className="hover:text-gold-300 transition-colors">LUT COLOR DESIGN</span>
              <span className="hidden sm:inline text-gold-400/30">•</span>
              <span className="hover:text-gold-300 transition-colors">AUDIO CATHARSIS</span>
              <span className="hidden sm:inline text-gold-400/30">•</span>
              <span className="hover:text-gold-300 transition-colors">CHRONOMETRY SPEED</span>
            </div>
          </div>
        </motion.div>

        {/* Aesthetic auxiliary technical signature line */}
        <div className="mt-8 flex justify-between items-center text-[7.5px] font-mono text-white/20 tracking-[0.32em] uppercase px-4 pointer-events-none">
          <span>PIPELINE // DAVINCI ACES CC</span>
          <span>ESTABLISHED 2018</span>
          <span>STABILITY // STABLE_INTEL</span>
        </div>
      </div>
    </section>
  );
}
