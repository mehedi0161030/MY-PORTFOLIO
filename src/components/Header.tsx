/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Film } from "lucide-react";

export default function Header() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/80 via-black/30 to-transparent backdrop-blur-[4px] border-b border-white/[0.03] py-5 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Luxury Brand Mark */}
        <div id="brand-logo" className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-gold-400/40 group-hover:border-gold-400 transition-all duration-700 bg-black/60">
            <Film className="w-3.5 h-3.5 text-gold-400 group-hover:rotate-12 transition-transform duration-700" />
            <span className="absolute inset-0 rounded-full bg-gold-400/5 scale-0 group-hover:scale-100 transition-transform duration-500" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-semibold text-sm tracking-[0.25em] text-gold-200 group-hover:text-gold-400 transition-colors duration-500">
              MEHEDI
            </span>
            <span className="font-mono text-[8px] tracking-[0.4em] text-white/40 uppercase">
              STUDIO
            </span>
          </div>
        </div>

        {/* Swiss watch catalog inspired header navigation */}
        <nav id="headline-nav" className="flex items-center gap-6 md:gap-10">
          <button
            onClick={() => scrollToSection("portfolio")}
            className="group flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/50 hover:text-gold-400 transition-colors duration-300"
          >
            <span className="text-gold-400/60 font-semibold group-hover:text-gold-400">01 //</span>
            <span className="uppercase hidden sm:inline">Reels</span>
          </button>
          
          <button
            onClick={() => scrollToSection("about")}
            className="group flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/50 hover:text-gold-400 transition-colors duration-300"
          >
            <span className="text-gold-400/60 font-semibold group-hover:text-gold-400">02 //</span>
            <span className="uppercase hidden sm:inline">Philosophy</span>
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="group flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/50 hover:text-gold-400 transition-colors duration-300"
          >
            <span className="text-gold-400/60 font-semibold group-hover:text-gold-400">03 //</span>
            <span className="uppercase hidden sm:inline">Inquire</span>
          </button>
        </nav>
      </div>
    </motion.header>
  );
}
