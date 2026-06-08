/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import AmbientBackground from "./components/AmbientBackground";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import PortfolioSection from "./components/PortfolioSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  return (
    <div className="relative min-h-screen text-white selection:bg-gold-400 selection:text-black">
      {/* 20k Premium Background Structure */}
      <AmbientBackground />

      {/* Persistent Navigation */}
      <Header />

      {/* Content flow */}
      <main className="relative z-10 w-full overflow-hidden">
        {/* Section 1 - Fullscreen Hero */}
        <HeroSection />

        {/* Section 2 - Portfolio Showcase (Directly after Hero) */}
        <PortfolioSection />

        {/* Section 3 - About (3-5 Lines Creed) */}
        <AboutSection />

        {/* Section 4 - Concluding Inquiries / Contact */}
        <ContactSection />
      </main>
    </div>
  );
}

