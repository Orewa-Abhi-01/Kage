/**
 * LoreSection.jsx
 * ===============
 * Story progression through scroll reveals
 * 
 * Features:
 * - Headline (scroll-in from top)
 * - Narrative beats (staggered scroll-reveals, left/right alternating)
 * - Parallax background
 * - Character silhouettes (fade in)
 * - Key story beats with emphasis
 * 
 * Animations:
 * - Scroll-triggered reveals (opacity + transform)
 * - Per-paragraph stagger timing
 * - Parallax background shift
 */

import React from "react";
import ScrollReveal from "../common/ScrollReveal";

const LoreSection = () => {
  const storyBeats = [
    {
      id: 1,
      text: "In shadows, legends are born.",
      direction: "up",
      delay: 0,
    },
    {
      id: 2,
      text: "A world consumed by chaos, where honor meant everything.",
      direction: "left",
      delay: 0.2,
    },
    {
      id: 3,
      text: "One warrior rises. A shadow that will change everything.",
      direction: "right",
      delay: 0.4,
    },
    {
      id: 4,
      text: "His name is forgotten. His legacy is eternal.",
      direction: "up",
      delay: 0.6,
    },
  ];

  return (
    <section className="lore-section relative w-full py-24 lg:py-32 bg-black overflow-hidden">
      {/* ──────── PARALLAX BACKGROUND ──────── */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img
          src="/images/world/silhouette.jpg"
          alt=""
          className="w-full h-full object-cover parallel-layer"
        />
      </div>

      {/* ──────── CONTENT CONTAINER ──────── */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 lg:px-8">
        {/* HEADING */}
        <ScrollReveal direction="up" delay={0} duration={1}>
          <h2 className="font-[fontOne] text-4xl lg:text-6xl text-center mb-16 text-red-600">
            The Story
          </h2>
        </ScrollReveal>

        {/* STORY BEATS */}
        <div className="space-y-8 lg:space-y-12">
          {storyBeats.map((beat) => (
            <ScrollReveal
              key={beat.id}
              direction={beat.direction}
              delay={beat.delay}
              duration={1}
            >
              <p className="font-[fontSix] text-xl lg:text-3xl leading-relaxed text-gray-200 max-w-2xl mx-auto">
                {beat.text}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoreSection;
