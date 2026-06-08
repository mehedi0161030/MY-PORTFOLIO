/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VideoProject, SocialLink } from "./types";

export const VIDEO_PROJECTS: VideoProject[] = [
  // --- CATEGORY 1: YOUTUBE LONG FORM (16:9 ratio) ---
  {
    id: "yt-1",
    title: "THE GOLDEN ORE ECLIPSE",
    client: "VALENTIN & MATTEO COUTURE",
    year: "2026",
    category: "Luxury Fashion Campaign",
    type: "youtube",
    youtubeId: "SSTu7MRgW44",
    synopsis: "An avant-garde exploration of tactile fabrics and heavy amber lighting. Utilizing frame-remapping, custom split-toning in DaVinci Resolve, and deep directional spatial audio to elevate a modern winter line to high fine art.",
    aspectRatio: "2.39:1 Anamorphic",
    frameRate: "24.00 fps",
    camera: "ARRI Alexa 35",
    lens: "Panavision C-Series",
    software: "Premiere Pro / Resolve Studio",
    thumbnailUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "yt-2",
    title: "ISLANDS OF MAJESTY",
    client: "National Geographic Studio",
    year: "2025",
    category: "Cinematic Travel Film",
    type: "youtube",
    youtubeId: "LPwWTRj6Oio",
    synopsis: "A sensory journey into the active volcanic ridges and heavy mist of northern Iceland. Captured strictly under overcast golden-hour sunbeams and edited with slow geographic pacing to portray intense natural isolation.",
    aspectRatio: "16:9 Cinema",
    frameRate: "23.976 fps",
    camera: "RED V-Raptor 8K",
    lens: "Leica Summilux-C",
    software: "DaVinci Resolve Studio",
    thumbnailUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "yt-3",
    title: "MAISON DE LA LUMIÈRE",
    client: "Maison d'Architecte",
    year: "2026",
    category: "Architectural Narrative",
    type: "youtube",
    youtubeId: "fi6CFB8-SxI",
    synopsis: "A masterclass in geometric structural composition. Edited strictly to follow custom piano arrangements, detailing the slow elegant movement of daylight across textured concrete, bronze panels, and reflecting pools.",
    aspectRatio: "2.00:1 Univisium",
    frameRate: "29.97 fps",
    camera: "Sony FX9 Cinema",
    lens: "Cooke S7/i Prime",
    software: "Premiere / After Effects",
    thumbnailUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
  },

  // --- CATEGORY 2: REELS / SHORT FORM (9:16 vertical ratio) ---
  {
    id: "reel-1",
    title: "NEO-TOKYO DRIFT SILHOUETTE",
    client: "Aether Motorsports",
    year: "2026",
    category: "Vertical Short Campaign",
    type: "reels",
    youtubeId: "jWlrhXZWcXU",
    synopsis: "An elegant vertical cut celebrating speed dynamics under pouring neon rain. Utilizing speed-ramps, chromatic aberration glints, and rapid bass thuds to lock attention within 15 raw high-octane seconds.",
    aspectRatio: "9:16 Vertical",
    frameRate: "60.00 fps",
    camera: "RED Komodo 6K",
    lens: "Atlas Orion Anamorphic",
    software: "Premiere Pro / After Effects",
    thumbnailUrl: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "reel-2",
    title: "PORTRAIT OF NOIR VELOUR",
    client: "LUMINA Magazine",
    year: "2025",
    category: "Cinematic Portrait Short",
    type: "reels",
    youtubeId: "DtpEGD0PM2k",
    synopsis: "A moody, vertical close-up study framing moving texture under amber neon filters. Custom grain overlays combined with fluid split-screen frames tell a sensory micro-story focused on tactile dark aesthetics.",
    aspectRatio: "9:16 Vertical",
    frameRate: "24.00 fps",
    camera: "Sony FX3 Master",
    lens: "Angenieux Optimo Zoom",
    software: "DaVinci Resolve Studio",
    thumbnailUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "reel-3",
    title: "METROPOLIS HYPERLAPSE DUST",
    client: "Sovereign Watch Co.",
    year: "2026",
    category: "Branded Social Ad",
    type: "reels",
    youtubeId: "scgdxKdNE4g",
    synopsis: "A spectacular vertical hyperlapse mapping time compression over historical towers. Designed to sync seamlessly with dynamic ticking loops, driving prestige brand representation across direct mobile delivery channels.",
    aspectRatio: "9:16 Vertical",
    frameRate: "30.00 fps",
    camera: "ARRI Alexa Mini LF",
    lens: "Zeiss Supreme Prime",
    software: "Premiere Pro",
    thumbnailUrl: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=600"
  },

  // --- CATEGORY 3: MOTION GRAPHICS REELS (9:16 vertical ratio) ---
  {
    id: "motion-1",
    title: "ANALOG KINETIC PULSES",
    client: "ECHO & SOUNDS LABS",
    year: "2026",
    category: "Futuristic Motion Design",
    type: "motion",
    youtubeId: "HM8OeC7yiUU",
    synopsis: "A high-octane sensory attack of rapidly cycling geometric glyphs and vector outlines. Synchronized beat-for-beat with analog synths to deliver dark, retro-futuristic audio-visual coherence.",
    aspectRatio: "9:16 Vertical",
    frameRate: "24.00 fps",
    camera: "Virtual Engine Cam",
    lens: "Bespoke Digital Pipeline",
    software: "After Effects / Cavalry",
    thumbnailUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "motion-2",
    title: "PARTICLE COLLIDER ORBIT",
    client: "Tesseract Quantum",
    year: "2025",
    category: "Abstract 3D Artwork",
    type: "motion",
    youtubeId: "zl_hadj97FM",
    synopsis: "A simulation of simulated light particles collapsing into orbit around a core. Customized color curves capture reflective golden textures, creating a continuous luxury loop conveying infinite computing potency.",
    aspectRatio: "9:16 Vertical",
    frameRate: "30.00 fps",
    camera: "Blender Cycles Render",
    lens: "Virtual Anamorphic Lens",
    software: "Blender / Resolve Studio",
    thumbnailUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "motion-3",
    title: "CHRONOMETRY KINETIC INDEX",
    client: "HOROLOGY GENÈVE",
    year: "2026",
    category: "Luxury Kinetic Typography",
    type: "motion",
    youtubeId: "qvHXvyHJfIs",
    synopsis: "A precision-focused animated typeface reveal celebrating microscopic watch gears. Designed with high contrast lines, soft golden bloom glows, and dynamic speed interpolation to convey watchmaking prestige.",
    aspectRatio: "9:16 Vertical",
    frameRate: "24.00 fps",
    camera: "Virtual Macro Camera",
    lens: "Virtual 100mm Macro Cine",
    software: "After Effects / Blender",
    thumbnailUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=600"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "WhatsApp",
    url: "https://wa.me/8801814856380",
    iconName: "MessageCircle",
    label: "+880 1814-856380",
    glowColor: "rgba(37, 211, 102, 0.45)"
  },
  {
    name: "Discord",
    url: "https://discord.gg/invite",
    iconName: "Hash",
    label: "@cinematic_editor",
    glowColor: "rgba(114, 137, 218, 0.45)"
  },
  {
    name: "Email",
    url: "mailto:editor@exclusive-cinema.com",
    iconName: "Mail",
    label: "Send Brief",
    glowColor: "rgba(212, 175, 55, 0.5)"
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@creative_editor",
    iconName: "Youtube",
    label: "Showreel Hub",
    glowColor: "rgba(255, 0, 0, 0.45)"
  },
  {
    name: "Instagram",
    url: "https://instagram.com/cinematic_editor",
    iconName: "Instagram",
    label: "Behind the Scenes",
    glowColor: "rgba(225, 48, 108, 0.45)"
  }
];
