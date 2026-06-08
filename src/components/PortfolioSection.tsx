/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  X, 
  Camera, 
  Aperture, 
  Eye, 
  Cpu, 
  Layers, 
  Tablet, 
  Sparkles, 
  Gauge, 
  RotateCcw,
  Compass,
  CornerDownRight,
  Maximize2
} from "lucide-react";
import { VideoProject } from "../types";
import { VIDEO_PROJECTS } from "../data";

export default function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(null);

  // Separate projects cleanly according to the strict specified categories
  const youtubeProjects = VIDEO_PROJECTS.filter(p => p.type === "youtube");
  const reelsProjects = VIDEO_PROJECTS.filter(p => p.type === "reels");
  const motionProjects = VIDEO_PROJECTS.filter(p => p.type === "motion");

  return (
    <section id="portfolio" className="relative py-28 md:py-40 px-4 md:px-12 max-w-7xl mx-auto overflow-hidden">
      
      {/* Decorative vertical blueprint lines (watch grid) */}
      <div className="absolute left-[3%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold-400/5 to-transparent hidden xl:block" />
      <div className="absolute right-[3%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold-400/5 to-transparent hidden xl:block" />

      {/* Main Luxury Section Title */}
      <div className="relative z-10 text-center mb-24 md:mb-32">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
          <span className="font-mono text-[9px] tracking-[0.45em] text-gold-400 uppercase">
            MASTER SHOWCASE CATALOGUE
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
        </div>
        <h2 className="font-display text-4xl md:text-6xl tracking-[0.16em] uppercase text-white font-medium leading-none">
          SELECTED <span className="text-gold-gradient font-semibold">WORKS</span>
        </h2>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-6" />
      </div>


      {/* ========================================== */}
      {/* CATEGORY 1: YOUTUBE LONG FORM (16:9)       */}
      {/* ========================================== */}
      <div className="mb-24 md:mb-32">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between border-b border-white/[0.04] pb-4 mb-12">
          <div className="flex items-center gap-3.5">
            <span className="font-mono text-xs text-gold-400 font-semibold tracking-wider">01 //</span>
            <div className="flex flex-col">
              <h3 className="font-display text-lg sm:text-xl tracking-[0.2em] uppercase text-white font-medium">
                Long-Form Videos
              </h3>
              <span className="font-mono text-[8px] tracking-[0.25em] text-white/40 uppercase mt-1">
                Widescreen / Branded Storytelling / 16:9 Ratio
              </span>
            </div>
          </div>
          <div className="mt-2 md:mt-0 font-mono text-[8.5px] tracking-widest text-[#F7E7B5] uppercase bg-gold-400/5 px-3 py-1 rounded border border-gold-400/25">
            Format: High Bitrate UHD Rec.709
          </div>
        </div>

        {/* 3 YouTube Horizontal Panels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {youtubeProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between"
            >
              {/* Premium Glass Panel Card */}
              <div className={`relative rounded-2xl overflow-hidden bg-gradient-to-b from-white/[0.05] via-white/[0.01] to-transparent p-2 border border-white/[0.04] group-hover:border-gold-400/50 transition-colors duration-700 backdrop-blur-[8px] shadow-2xl ${idx % 2 === 0 ? 'premium-gold-shine' : 'premium-gold-shine-delayed'}`}>
                
                {/* 16:9 Horizontal Frame Container */}
                <div 
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[16/9] w-full rounded-xl overflow-hidden cursor-pointer bg-black/60 group"
                >
                  {/* Image Thumbnail with fine luxury scale */}
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 group-hover:opacity-40 transition-transform duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />

                  {/* Amber/Gold highlight glow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute -inset-px bg-radial from-gold-400/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  {/* Corner brackets representing calibrated camera viewfinder */}
                  <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-white/20 group-hover:border-gold-400 transition-colors duration-500" />
                  <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-white/20 group-hover:border-gold-400 transition-colors duration-500" />
                  <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/20 group-hover:border-gold-400 transition-colors duration-500" />
                  <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/20 group-hover:border-gold-400 transition-colors duration-500" />

                  {/* Gold Glowing outer reflection shadow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[#d4af37]/[0.02] shadow-[inset_0_0_20px_rgba(212,175,55,0.2)] pointer-events-none" />

                  {/* Play Trigger Badge */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-12 h-12 rounded-full border border-gold-400/40 group-hover:border-gold-400 group-hover:scale-110 transition-all duration-700 bg-black/70 backdrop-blur-[6px] flex items-center justify-center shadow-lg">
                      <Play className="w-4.5 h-4.5 text-gold-400 fill-gold-400/20 translate-x-[1px]" />
                    </div>
                  </div>

                  {/* Lower Frame Coordinates */}
                  <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between font-mono text-[7px] text-white/30 uppercase tracking-[0.2em] pointer-events-none">
                    <span>STABILITY RATING: 99.8%</span>
                    <span>16:9 • DUAL-CHANNEL</span>
                  </div>
                </div>
              </div>

              {/* Title Block & Specifications below Youtube Long Form */}
              <div className="mt-5 px-1.5">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h4 className="font-display font-medium text-base tracking-[0.12em] text-white group-hover:text-gold-200 transition-colors duration-500">
                    {project.title}
                  </h4>
                  <span className="font-mono text-[8.5px] text-gold-300 font-semibold tracking-wider">
                    {project.year}
                  </span>
                </div>
                <div className="font-mono text-[8px] tracking-widest text-white/35 uppercase mb-3">
                  CLIENT: <span className="text-white/60">{project.client}</span>
                </div>
                <p className="font-sans text-xs font-light text-slate-300/80 leading-relaxed tracking-wide mb-4 line-clamp-2">
                  {project.synopsis}
                </p>

                {/* Standard specs block */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-3 border-t border-white/[0.04] text-white/40 font-mono text-[8px] tracking-wider uppercase">
                  <div className="flex items-center gap-1.5">
                    <Camera className="w-2.5 h-2.5 text-gold-300/50" />
                    <span>{project.camera}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Aperture className="w-2.5 h-2.5 text-gold-300/50" />
                    <span>{project.lens}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-2.5 h-2.5 text-gold-300/50" />
                    <span>{project.frameRate}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Cpu className="w-2.5 h-2.5 text-gold-300/50" />
                    <span>{project.software}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>


      {/* ========================================== */}
      {/* CATEGORY 2: REELS / SHORT FORM (9:16)      */}
      {/* ========================================== */}
      <div className="mb-24 md:mb-32">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between border-b border-white/[0.04] pb-4 mb-14">
          <div className="flex items-center gap-3.5">
            <span className="font-mono text-xs text-gold-400 font-semibold tracking-wider">02 //</span>
            <div className="flex flex-col">
              <h3 className="font-display text-lg sm:text-xl tracking-[0.2em] uppercase text-white font-medium">
                Vertical Campaign Reels
              </h3>
              <span className="font-mono text-[8px] tracking-[0.25em] text-white/40 uppercase mt-1">
                Luxury Socials & Ads / Mobile Optimization / 9:16 Ratio
              </span>
            </div>
          </div>
          <div className="mt-2 md:mt-0 font-mono text-[8.5px] tracking-widest text-[#F7E7B5] uppercase bg-gold-400/5 px-3 py-1 rounded border border-gold-400/25">
            Display: Premium Mobile Mockups
          </div>
        </div>

        {/* 3 Reels Vertical Panels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 max-w-5xl mx-auto relative z-10">
          {reelsProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col"
            >
              {/* Luxury Smartphone Mockup Presentation */}
              <div className="relative self-center w-full max-w-[280px] rounded-[36px] bg-[#0d0d0d] p-3 border-2 border-gold-400/35 group-hover:border-gold-300 transition-colors duration-700 shadow-[0_15px_40px_rgba(212,175,55,0.05)] hover:shadow-[0_15px_50px_rgba(212,175,55,0.22)] transform group-hover:scale-[1.02] transition-transform duration-500">
                
                {/* Dynamic Gloss Refraction Sheet */}
                <div className="absolute inset-0 rounded-[34px] overflow-hidden pointer-events-none z-10">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.02] to-white/[0.04]" />
                  <div className="absolute -top-[100%] left-0 right-0 h-[200%] bg-gradient-to-r from-transparent via-white/[0.015] to-transparent -skew-x-12 translate-x-[-150%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out" />
                </div>

                {/* Upper Speaker Grill / Camera Dot */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 h-4 w-20 rounded-full bg-black/80 z-20 flex items-center justify-center border border-white/[0.03]">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500/30 mr-1.5" />
                  <div className="w-1 h-1 rounded-full bg-gold-400/50" />
                </div>

                {/* 9:16 Core Video Card Screen */}
                <div 
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[9/16] w-full rounded-[28px] overflow-hidden cursor-pointer bg-zinc-950"
                >
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-35 transition-opacity duration-700"
                    referrerPolicy="no-referrer"
                  />

                  {/* Gradient shadow to overlay titles inside phone */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 z-0" />

                  {/* Play symbol */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border border-gold-400/40 bg-black/60 backdrop-blur-md flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500">
                      <Play className="w-4 h-4 text-gold-400 fill-gold-400/20 translate-x-[1px]" />
                    </div>
                  </div>

                  {/* Inner text for social mobile presentation aesthetic */}
                  <div className="absolute bottom-5 inset-x-4 z-10 text-left">
                    <span className="font-mono text-[7px] tracking-[0.25em] text-gold-300 uppercase block mb-1">
                      {project.category}
                    </span>
                    <h4 className="font-display font-medium text-sm tracking-[0.12em] text-white/95 uppercase line-clamp-1">
                      {project.title}
                    </h4>
                    <p className="font-mono text-[7px] text-white/40 tracking-wider truncate mt-1">
                      TIME: {project.frameRate} // {project.year}
                    </p>
                  </div>
                </div>
              </div>

              {/* Minimal specs note below phone */}
              <div className="text-center mt-5">
                <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-white/40 block">
                  {project.client}
                </span>
                <span className="font-sans text-[11px] font-light text-slate-300 mt-1 block">
                  {project.camera} • {project.lens}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>


      {/* ========================================== */}
      {/* CATEGORY 3: MOTION GRAPHICS REELS (9:16)    */}
      {/* ========================================== */}
      <div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between border-b border-white/[0.04] pb-4 mb-14">
          <div className="flex items-center gap-3.5">
            <span className="font-mono text-xs text-gold-400 font-semibold tracking-wider">03 //</span>
            <div className="flex flex-col">
              <h3 className="font-display text-lg sm:text-xl tracking-[0.2em] uppercase text-white font-medium">
                Motion Graphics Works
              </h3>
              <span className="font-mono text-[8px] tracking-[0.25em] text-white/40 uppercase mt-1">
                3D Visual Artifices / Title Kinetics / Dynamic Timing / 9:16 Frame
              </span>
            </div>
          </div>
          <div className="mt-2 md:mt-0 font-mono text-[8.5px] tracking-widest text-[#F7E7B5] uppercase bg-gold-400/5 px-3 py-1 rounded border border-gold-400/25">
            System: virtual camera geometry
          </div>
        </div>

        {/* 3 Motion Graphics Vertical Panels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 max-w-5xl mx-auto relative z-10">
          {motionProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col"
            >
              {/* Futuristic Viewports with complex holographic markers & glow */}
              <div className={`relative self-center w-full max-w-[280px] rounded-3xl bg-radial from-white/[0.05] via-transparent p-2.5 border border-white/[0.03] group-hover:border-gold-400/35 transition-all duration-700 backdrop-blur-[4px] shadow-[inset_0_0_20px_rgba(255,255,255,0.01)] ${idx % 2 === 0 ? 'premium-gold-shine' : 'premium-gold-shine-delayed'}`}>
                
                {/* Abstract corner HUD brackets indicating digital precision */}
                <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold-400/40 opacity-40 group-hover:opacity-100 group-hover:border-gold-400 transition-all duration-500 rounded-tl-sm pointer-events-none" />
                <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold-400/40 opacity-40 group-hover:opacity-100 group-hover:border-gold-400 transition-all duration-500 rounded-tr-sm pointer-events-none" />
                <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold-400/40 opacity-40 group-hover:opacity-100 group-hover:border-gold-400 transition-all duration-500 rounded-bl-sm pointer-events-none" />
                <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold-400/40 opacity-40 group-hover:opacity-100 group-hover:border-gold-400 transition-all duration-500 rounded-br-sm pointer-events-none" />

                <div 
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[9/16] w-full rounded-2xl overflow-hidden cursor-pointer bg-zinc-950"
                >
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 group-hover:opacity-30 transition-all duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />

                  {/* High Tech Cyber Overlays */}
                  <div className="absolute inset-0 bg-radial from-[#d4af37]/5 via-transparent to-black/80 pointer-events-none" />
                  
                  {/* Digital tracking grids */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                  {/* Soft golden edge bloom inside */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gold-400/[0.015] shadow-[inset_0_0_25px_rgba(212,175,55,0.15)] pointer-events-none" />

                  {/* Play Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-11 h-11 rounded-lg border border-gold-400/30 group-hover:border-gold-400 group-hover:rotate-45 transition-all duration-700 bg-black/75 backdrop-blur-[5px] flex items-center justify-center">
                      <div className="group-hover:-rotate-45 transition-transform duration-700">
                        <Play className="w-4 h-4 text-gold-400 fill-gold-400/10 translate-x-[1px]" />
                      </div>
                    </div>
                  </div>

                  {/* Virtual timecode counter bar indicator */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none font-mono text-[7px] text-[#C9A227]">
                    <span>REC: READY</span>
                    <span className="font-semibold">00:15:00</span>
                  </div>

                  {/* Software rendering logs inside card */}
                  <div className="absolute bottom-4 inset-x-4 pointer-events-none font-mono text-[6.5px] text-white/30 text-left uppercase space-y-0.5">
                    <div className="flex justify-between border-b border-white/[0.04] pb-0.5">
                      <span>PIPELINE:</span>
                      <span className="text-white/60">{project.software}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>FPS RATE:</span>
                      <span className="text-white/60">{project.frameRate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Title specs */}
              <div className="text-center mt-5">
                <h4 className="font-display font-medium text-sm tracking-[0.15em] text-white group-hover:text-gold-200 transition-colors duration-500 uppercase">
                  {project.title}
                </h4>
                <span className="font-mono text-[8px] tracking-[0.25em] text-gold-400 uppercase mt-1 block">
                  {project.client}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>


      {/* ========================================== */}
      {/* FULLSCREEN IMMERSIVE CINEMA THEATRE PLAYER */}
      {/* ========================================== */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/97 backdrop-blur-md"
          >
            {/* Background Close Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_30%,rgba(0,0,0,0.95)_100%)]" onClick={() => setSelectedProject(null)} />

            <motion.div
              initial={{ scale: 0.94, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 140 }}
              className="relative w-full max-w-5xl rounded-[24px] overflow-hidden bg-zinc-950 border border-gold-400/30 p-4 md:p-6 shadow-[0_0_80px_rgba(212,175,55,0.12)] z-10 flex flex-col"
            >
              {/* Outer Golden Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-[1px] bg-gold-400" />
              <div className="absolute top-0 left-0 w-[1px] h-8 bg-gold-400" />
              <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-gold-400" />
              <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-gold-400" />

              {/* Close Button & Header */}
              <div className="flex items-center justify-between mb-4 border-b border-white/[0.04] pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                  <span className="font-mono text-[9px] tracking-[0.35em] text-gold-300 font-semibold uppercase">
                    THEATRE MONITOR ACTIVE
                  </span>
                </div>
                <button
                  id="close-theatre-btn"
                  onClick={() => setSelectedProject(null)}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[0.25em] uppercase text-white/50 hover:text-gold-200 transition-colors duration-300 cursor-pointer group"
                >
                  <span>Close Viewer [ESC]</span>
                  <X className="w-4 h-4 p-0.5 border border-white/10 group-hover:border-gold-400 rounded-md transition-colors" />
                </button>
              </div>

              {/* Responsive Iframe Container frame */}
              <div className={`relative w-full bg-black border border-white/[0.04] overflow-hidden shadow-2xl rounded-xl ${
                selectedProject.type === 'youtube' ? 'aspect-[16/9]' : 'aspect-[9/16] max-h-[65vh] max-w-[360px] mx-auto'
              }`}>
                <iframe
                  src={`https://www.youtube.com/embed/${selectedProject.youtubeId}?autoplay=1&rel=0&modestbranding=1&hd=1`}
                  title={selectedProject.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Meta Specs Layout Section inside Modal */}
              <div className="mt-6 max-w-xl mx-auto w-full pt-2">
                {/* Technical Index Bar */}
                <div className="border border-white/[0.04] rounded-xl bg-gradient-to-b from-white/[0.02] to-transparent p-5 flex flex-col justify-between">
                  <span className="font-mono text-[7.5px] tracking-widest text-white/40 uppercase block border-b border-white/[0.05] pb-2 mb-3 text-center">
                    TECHNICAL DATA INDEX
                  </span>

                  <div className="space-y-3.5 font-mono text-[8.5px] tracking-widest uppercase">
                    <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                      <span className="text-white/40">CAMERA BODY:</span>
                      <span className="text-white/90">{selectedProject.camera}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                      <span className="text-white/40">CINE OPTICS:</span>
                      <span className="text-white/90">{selectedProject.lens}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                      <span className="text-white/40">CAPTURE FPS:</span>
                      <span className="text-white/90">{selectedProject.frameRate}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                      <span className="text-white/40">COLOR PIPELINE:</span>
                      <span className="text-[#C9A227]">{selectedProject.software}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/40">CROP COEFF:</span>
                      <span className="text-white/90">{selectedProject.aspectRatio}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
