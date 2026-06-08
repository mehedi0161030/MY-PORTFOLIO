/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export default function AmbientBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate an absolute deterministic set of luxury gold metallic floating glow particles
    const items: Particle[] = Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage of width
      y: Math.random() * 100, // percentage of height
      size: Math.random() * 3.5 + 1.5, // 1.5px to 5px
      delay: Math.random() * 5,
      duration: Math.random() * 20 + 25, // 25s to 45s of extremely slow elegant lift
      opacity: Math.random() * 0.4 + 0.15, // soft and elegant
    }));
    setParticles(items);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#030200] select-none pointer-events-none">
      {/* Baseline Ambient Warm Gold Haze - to guarantee 70% Gold Atmosphere */}
      <div className="absolute inset-0 bg-radial from-[#3a2908]/30 via-[#0a0802] to-black opacity-95 z-0" />
      
      {/* Master Solid-to-Glow Background Linear Shifters */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#211703]/25 via-black/45 to-[#2c1e05]/20 mix-blend-color-dodge pointer-events-none z-0" />

      {/* ========================================== */}
      {/* DEEP GLOW SOURCE 1: THE AURIC ZENITH (Top-Left Dynamic Stream) */}
      {/* ========================================== */}
      <motion.div
        animate={{
          x: [-40, 20, -10, -40],
          y: [-25, 15, -15, -25],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[20%] -left-[15%] w-[75vw] h-[75vw] pointer-events-none mix-blend-screen"
      >
        {/* Layer 1: Hyper Core (Hot-spot) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#FFFBF0] opacity-95 blur-[6px]" />
        {/* Layer 2: Core Halo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-[#F7E7B5]/75 opacity-85 blur-[28px]" />
        {/* Layer 3: Main Volumetric Diffuse */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-[#D4AF37]/35 opacity-70 blur-[75px]" />
        {/* Layer 4: Expanded Outer Field */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-[#BD962C]/20 opacity-45 blur-[150px]" />
        {/* Layer 5: Giant Environmental Scatter */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75vw] h-[75vw] rounded-full bg-[#5f4014]/25 opacity-35 blur-[280px]" />
      </motion.div>


      {/* ========================================== */}
      {/* DEEP GLOW SOURCE 2: THE BRASS MIDAS (Center-Right Breathing) */}
      {/* ========================================== */}
      <motion.div
        animate={{
          x: [40, -30, 15, 40],
          y: [30, -20, 40, 30],
          scale: [0.9, 1.08, 1.02, 0.9],
        }}
        transition={{
          duration: 44,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute top-[25%] -right-[20%] w-[80vw] h-[80vw] pointer-events-none mix-blend-screen"
      >
        {/* Layer 1: Hyper Core */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF7E0] opacity-90 blur-[5px]" />
        {/* Layer 2: Core Halo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22vw] h-[22vw] rounded-full bg-[#ECCD7D]/60 opacity-80 blur-[45px]" />
        {/* Layer 3: Main Volumetric Diffuse */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45vw] h-[45vw] rounded-full bg-[#D4AF37]/30 opacity-65 blur-[100px]" />
        {/* Layer 4: Expanded Outer Field */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65vw] h-[65vw] rounded-full bg-[#7E591B]/25 opacity-40 blur-[180px]" />
        {/* Layer 5: Giant Environmental Haze */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full bg-[#422C0E]/30 opacity-30 blur-[320px]" />
      </motion.div>


      {/* ========================================== */}
      {/* DEEP GLOW SOURCE 3: NADIR AMBER HARVEST (Lower-Left Volumetrics) */}
      {/* ========================================== */}
      <motion.div
        animate={{
          x: [-20, 35, -15, -20],
          y: [50, -10, 30, 50],
          scale: [1.05, 0.92, 1.12, 1.05],
        }}
        transition={{
          duration: 48,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute -bottom-[15%] -left-[20%] w-[85vw] h-[85vw] pointer-events-none mix-blend-screen"
      >
        {/* Layer 1: Core Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#FFF9EB] opacity-85 blur-[12px]" />
        {/* Layer 2: Diffuse Sphere */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] rounded-full bg-[#F5EEBD]/45 opacity-75 blur-[70px]" />
        {/* Layer 3: Broad Scatter */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] rounded-full bg-[#E2A945]/20 opacity-55 blur-[140px]" />
        {/* Layer 4: Massive Atmospheric Haze */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vw] rounded-full bg-[#5f4014]/22 opacity-40 blur-[300px]" />
      </motion.div>


      {/* ========================================== */}
      {/* DEEP GLOW SOURCE 4: ELYSIAN GLIMMER (Center Backplate Ambient Glow) */}
      {/* ========================================== */}
      <motion.div
        animate={{
          opacity: [0.35, 0.55, 0.35],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/6 w-[90vw] h-[60vh] rounded-full bg-radial from-[#d4af37]/8 via-[#5f4014]/3 to-transparent blur-[210px] pointer-events-none mix-blend-screen"
      />


      {/* Anamorphic Flare Lines / Cinematic Light Passes */}
      <div className="absolute top-[18%] left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold-200/30 to-transparent blur-[1px] opacity-80" />
      <div className="absolute top-[18%] left-0 right-0 h-[8px] bg-gradient-to-r from-transparent via-gold-400/8 to-transparent blur-[10px] opacity-65 animate-pulse" />

      <div className="absolute bottom-[28%] left-0 right-0 h-[1.2px] bg-gradient-to-r from-transparent via-[#f5eebd]/20 to-transparent blur-[2px] opacity-65" />
      <div className="absolute bottom-[28%] left-0 right-0 h-[12px] bg-gradient-to-r from-transparent via-[#d4af37]/4 to-transparent blur-[16px] opacity-50" />


      {/* Pure Floating Metallic Gold Dust Particles */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ 
              x: `${particle.x}%`, 
              y: `${particle.y + 100}%`, 
              opacity: 0,
              scale: Math.random() * 0.4 + 0.6 
            }}
            animate={{
              y: ["105%", "-10%"],
              opacity: [0, particle.opacity, particle.opacity, 0],
              x: [
                `${particle.x}%`, 
                `${particle.x + (Math.random() * 12 - 6)}%`, 
                `${particle.x + (Math.random() * 12 - 6)}%`
              ]
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "linear",
            }}
            className="absolute rounded-full bg-gradient-to-b from-[#fff6d6] via-[#d4af37] to-[#8c6f1b] shadow-[0_0_12px_rgba(255,246,214,0.7)]"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
          />
        ))}
      </div>

      {/* Real-time organic camera vignetting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_30%,rgba(13,10,5,0.75)_100%)] z-10 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 z-10 pointer-events-none" />

      {/* Cinematic Film Grain Layer for tactile organic feel */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none z-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
