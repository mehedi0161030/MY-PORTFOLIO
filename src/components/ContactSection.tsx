/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowUpRight, Mail, Youtube, Instagram } from "lucide-react";
import { SOCIAL_LINKS } from "../data";

// Custom authentic high-fidelity SVG paths for Discord and WhatsApp to guarantee realistic brand icons
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.112-2.905-6.986C16.543 1.88 14.07 .85 11.43 .85c-5.448 0-9.877 4.417-9.882 9.864a9.799 9.799 0 001.5 5.124l-.99 3.616 3.701-.97c1.554.848 3.12 1.284 4.818 1.284zM17.16 14.195c-.302-.15-1.791-.883-2.068-.984-.277-.1-.478-.15-.68.15-.201.303-.78.984-.956 1.186-.176.201-.353.226-.655.075-.302-.15-1.276-.47-2.43-1.498-.898-.8-1.503-1.789-1.68-2.091-.176-.302-.019-.465.132-.614.136-.135.302-.35.453-.527.151-.177.201-.302.302-.503.101-.201.05-.377-.025-.527-.075-.15-.68-1.637-.932-2.24-.246-.59-.496-.51-.68-.52-.176-.01-.377-.01-.578-.01a1.11 1.11 0 00-.804.376c-.276.302-1.056 1.03-1.056 2.512 0 1.48 1.08 2.915 1.23 3.116.15.201 2.126 3.245 5.15 4.554.719.311 1.28.497 1.718.637.722.23 1.38.197 1.9.12.58-.087 1.791-.733 2.043-1.442.251-.708.251-1.316.176-1.442-.075-.125-.276-.201-.578-.352z" />
  </svg>
);

const DiscordIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495a18.27 18.27 0 00-5.4877 0 12.64 12.64 0 00-.6173-1.2495.077.077 0 00-.0785-.0371 19.782 19.782 0 00-4.8852 1.515c-.0045.0016-.009.0045-.012.0086C.1084 10.0417-.4616 15.56 1.71 21.04c.0016.0045.0045.0086.0086.012a20.16 20.16 0 006.072 3.0784.0825.0825 0 00.088-.0287c.4611-.6304.8732-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057 13.0933 13.0933 0 01-1.9084-.912.0778.0778 0 01-.0077-.1282c.126-.0943.2519-.1916.3725-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1206.1.246.198.3725.2924a.0777.0777 0 01-.0066.1272 12.2986 12.2986 0 01-1.9084.911.0762.0762 0 00-.0407.1067c.3604.698.7716 1.3628 1.225 1.9932a.076.076 0 00.088.0297 20.08 20.08 0 006.072-3.078c.0045-.003.007-.006.008-.011 2.2285-5.91-.4974-11.3346-6.0435-16.6575a.0727.0727 0 00-.012-.0086zm-11.95 9.2203c-1.1635 0-2.1178-1.0601-2.1178-2.3524 0-1.2922.9405-2.3524 2.1178-2.3524 1.1851 0 2.1319 1.068 2.1178 2.3524 0 1.2923-.9405 2.3524-2.1178 2.3524zm7.41 0c-1.1635 0-2.1178-1.0601-2.1178-2.3524 0-1.2922.9405-2.3524 2.1178-2.3524 1.1851 0 2.1319 1.068 2.1178 2.3524 0 1.2923-.9405 2.3524-2.1178 2.3524z" />
  </svg>
);

export default function ContactSection() {
  const getIcon = (name: string) => {
    switch (name) {
      case "MessageCircle":
        return <WhatsAppIcon />;
      case "Hash":
        return <DiscordIcon />;
      case "Mail":
        return <Mail className="w-5 h-5 text-gold-400 group-hover:text-gold-200 transition-colors" />;
      case "Youtube":
        return <Youtube className="w-5 h-5 text-gold-400 group-hover:text-gold-200 transition-colors" />;
      case "Instagram":
        return <Instagram className="w-5 h-5 text-gold-400 group-hover:text-gold-200 transition-colors" />;
      default:
        return <Mail className="w-5 h-5" />;
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-40 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
      
      {/* Dynamic Golden Flare Ambient Soft Halo */}
      <div className="absolute bottom-[8%] w-[500px] h-[200px] bg-[#d4af37]/[0.035] rounded-full blur-[120px] pointer-events-none" />

      {/* Cinematic Tagline / Section Indicator */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 0.85, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="font-mono text-[9px] tracking-[0.45em] text-gold-400 uppercase mb-8"
      >
        03 // EXCLUSIVE CORRESPONDENCE
      </motion.div>

      {/* Main Closing High-Prestige Message */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="font-display font-medium text-4xl sm:text-5xl md:text-6xl tracking-[0.16em] leading-tight uppercase max-w-4xl mb-16"
      >
        Let’s Create <br />
        <span className="text-gold-gradient font-semibold">Something Exceptional.</span>
      </motion.h2>

      {/* Luxury Interlinked Anchor Contacts */}
      <div className="flex flex-wrap justify-center gap-5 md:gap-6 max-w-4xl relative z-10">
        {SOCIAL_LINKS.map((link, idx) => (
          <motion.a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ 
              y: -5, 
              boxShadow: `0 10px 40px ${link.glowColor}`,
              borderColor: "rgba(212, 175, 55, 0.6)"
            }}
            className="group flex items-center gap-4 px-7 py-4.5 rounded-[16px] border border-white/[0.04] bg-gradient-to-b from-white/[0.03] to-transparent hover:border-gold-400/40 transition-all duration-500 backdrop-blur-[6px]"
          >
            {/* Authentic Brand Icon Container */}
            <div className="text-gold-400 group-hover:text-gold-200 transition-colors duration-300">
              {getIcon(link.iconName)}
            </div>

            {/* Label Layout */}
            <div className="flex flex-col text-left">
              <span className="font-mono text-[7px] tracking-widest text-white/35 uppercase group-hover:text-[#F7E7B5]/60 transition-colors duration-300">
                {link.name}
              </span>
              <span className="font-sans text-xs font-light text-slate-300 tracking-[0.06em] group-hover:text-white transition-colors duration-300 uppercase">
                {link.label}
              </span>
            </div>

            {/* Micro gold pointer arrow */}
            <ArrowUpRight className="w-3.5 h-3.5 text-white/25 group-hover:text-gold-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ml-1.5" />
          </motion.a>
        ))}
      </div>

      {/* Majestic Closing Institutional Footer */}
      <footer className="mt-32 md:mt-40 border-t border-white/[0.04] pt-12 w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-6 opacity-30 text-white/70">
        <div className="flex flex-col items-center sm:items-start text-xs font-mono tracking-widest uppercase">
          <span className="text-[10px] text-white/70 font-semibold tracking-[0.3em]">MEHEDI DESIGN SYSTEMS</span>
          <span className="text-[8px] text-white/40 mt-1.5">© 2026 MEHEDI. DESIGNED FOR FILMMAKERS.</span>
        </div>
        
        <div className="flex gap-4 font-mono text-[8px] tracking-[0.25em] uppercase text-white/50">
          <span>PIPELINE: Rec.2020 ACES</span>
          <span>•</span>
          <span>FPS SYNC: PAL/NTSC</span>
        </div>
      </footer>
    </section>
  );
}
