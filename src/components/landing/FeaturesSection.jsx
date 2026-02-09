/**
 * FeaturesSection.jsx
 * ===================
 * Gameplay pillars and key features
 * 
 * Features:
 * - Feature cards with icons
 * - Scroll-triggered reveals (bounce ease on icons)
 * - Text slide-up on scroll-in
 * - Staggered per-card timing
 */

import React from "react";
import ScrollReveal from "../common/ScrollReveal";
import ParticleSystem from "../common/ParticleSystem";

const FEATURES = [
  {
    id: 1,
    icon: "⚔️",
    title: "Deep Combat",
    description: "Master a skill-based combat system where every action matters.",
  },
  {
    id: 2,
    icon: "🗺️",
    title: "Vast Exploration",
    description: "Discover hidden zones and secrets across a dark world.",
  },
  {
    id: 3,
    icon: "📖",
    title: "Narrative Driven",
    description: "Multiple story arcs shaped by your choices and convictions.",
  },
  {
    id: 4,
    icon: "⚡",
    title: "Powerful Abilities",
    description: "Unlock devastating techniques as you progress.",
  },
  {
    id: 5,
    icon: "🏆",
    title: "Challenge Tiers",
    description: "Play your way with difficulty options for all skill levels.",
  },
  {
    id: 6,
    icon: "🎵",
    title: "Immersive Soundscape",
    description: "Orchestral score that adapts to your gameplay.",
  },
];

const FeatureCard = ({ feature, index }) => {
  return (
    <ScrollReveal direction="up" delay={index * 0.1} duration={0.8}>
      <div className="feature-card text-center group">
        {/* ICON */}
        <div className="text-6xl mb-4 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
          {feature.icon}
        </div>

        {/* TITLE */}
        <h3 className="font-[fontOne] text-2xl text-red-600 mb-2">
          {feature.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-gray-400 text-sm leading-relaxed">
          {feature.description}
        </p>

        {/* BOTTOM ACCENT */}
        <div className="w-12 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </ScrollReveal>
  );
};

const FeaturesSection = () => {
  return (
    <section className="features-section relative w-full py-24 lg:py-32 bg-black overflow-hidden">
      {/* BACKGROUND PARTICLES */}
      <ParticleSystem
        particleType="energy"
        particleCount={30}
        intensity={0.5}
        speed={0.5}
        className="absolute inset-0 z-0"
      />

      {/* ──────── CONTENT CONTAINER ──────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        {/* HEADING */}
        <ScrollReveal direction="up" delay={0} duration={1}>
          <h2 className="font-[fontOne] text-4xl lg:text-6xl text-center mb-4 text-red-600">
            Built for Mastery
          </h2>
          <p className="text-center text-gray-400 mb-16">
            Experience a game crafted for those who demand excellence.
          </p>
        </ScrollReveal>

        {/* FEATURE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
