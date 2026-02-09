/**
 * Landing.jsx
 * ============
 * Master landing page component
 * Single-scroll narrative experience
 * AWwards-competitive, game-studio presentation
 */

import React from "react";
import { TransitionProvider } from "../contexts/TransitionContext";

// Import main sections
import HeroSection from "./landing/HeroSection";
import LoreSection from "./landing/LoreSection";
import CharactersSection from "./landing/CharactersSection";
import WorldSection from "./landing/WorldSection";
import MediaSection from "./landing/MediaSection";
import FeaturesSection from "./landing/FeaturesSection";
import CTASection from "./landing/CTASection";
import Footer from "./landing/Footer";

/**
 * Landing Page Structure:
 * 
 * [1] Hero → Cinematic intro (pinned scroll, 8–10s experience)
 * [2] Lore → Story progression (scroll reveals, parallax)
 * [3] Characters → Interactive roster (clip-path, relationships)
 * [4] World → Environment showcase (3D parallax, multiple locations)
 * [5] Media → Gallery (video + screenshots, lightbox)
 * [6] Features → Gameplay pillars (cards, icon animations)
 * [7] CTA → Wishlist + newsletter
 * [8] Footer → Credits, links
 */

function Landing() {
  return (
    <TransitionProvider>
      <div className="landing-page min-h-screen bg-black text-white overflow-x-hidden">
        
        {/* ──────── SECTION 1: HERO ──────── */}
        <HeroSection />

        {/* ──────── SECTION 2: LORE ──────── */}
        <LoreSection />

        {/* ──────── SECTION 3: CHARACTERS ──────── */}
        <CharactersSection />

        {/* ──────── SECTION 4: WORLD ──────── */}
        <WorldSection />

        {/* ──────── SECTION 5: MEDIA ──────── */}
        <MediaSection />

        {/* ──────── SECTION 6: FEATURES ──────── */}
        <FeaturesSection />

        {/* ──────── SECTION 7: CTA ──────── */}
        <CTASection />

        {/* ──────── SECTION 8: FOOTER ──────── */}
        <Footer />

      </div>
    </TransitionProvider>
  );
}

export default Landing;
