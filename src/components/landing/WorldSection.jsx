/**
 * WorldSection.jsx
 * ================
 * Environment showcase with 3D parallax layers
 * 
 * Features:
 * - Full-bleed background with multiple parallax layers
 * - Location cards (title, description)
 * - Mouse parallax (layers shift on cursor movement)
 * - Scroll parallax (different layer speeds)
 * - Atmospheric fog/effects
 */

import React, { useState } from "react";
import ScrollReveal from "../common/ScrollReveal";
import gsap from "gsap";

const LOCATIONS = [
  {
    id: 1,
    name: "Obsidian Temple",
    description: "Where ancient traditions still hold power.",
    image: "/images/world/temple.jpg",
    mood: "Sacred, mysterious",
  },
  {
    id: 2,
    name: "Crimson Wastes",
    description: "A land scarred by endless conflict.",
    image: "/images/world/wastes.jpg",
    mood: "Desolate, foreboding",
  },
  {
    id: 3,
    name: "Shadow Forest",
    description: "Where light fears to tread.",
    image: "/images/world/forest.jpg",
    mood: "Dark, enchanting",
  },
  {
    id: 4,
    name: "The Abyss",
    description: "Where legends are born... or lost.",
    image: "/images/world/abyss.jpg",
    mood: "Endless, timeless",
  },
];

const WorldSection = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    setMousePos({
      x: (clientX - centerX) * 0.02,
      y: (clientY - centerY) * 0.02,
    });
  };

  return (
    <section
      className="world-section relative w-full min-h-screen py-24 lg:py-32 bg-black overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* ──────── PARALLAX BACKGROUND LAYERS ──────── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Layer 1: Mountains (slowest) */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
          }}
        >
          <img
            src="/images/world/mountains.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Layer 2: Fog */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            transform: `translate(${mousePos.x * 0.6}px, ${mousePos.y * 0.6}px)`,
          }}
        >
          <div className="w-full h-full bg-gradient-to-b from-transparent via-black to-black" />
        </div>

        {/* Layer 3: Foreground (fastest) */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            transform: `translate(${mousePos.x * 0.9}px, ${mousePos.y * 0.9}px)`,
          }}
        >
          <img
            src="/images/world/foreground.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* ──────── CONTENT CONTAINER ──────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        {/* HEADING */}
        <ScrollReveal direction="up" delay={0} duration={1}>
          <h2 className="font-[fontOne] text-4xl lg:text-6xl text-center mb-4 text-red-600">
            A World of Shadows & Secrets
          </h2>
          <p className="text-center text-gray-400 mb-16">
            Explore lands where darkness and light collide.
          </p>
        </ScrollReveal>

        {/* LOCATION CARDS */}
        <div className="space-y-12 lg:space-y-16">
          {LOCATIONS.map((location, i) => (
            <ScrollReveal
              key={location.id}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={i * 0.1}
              duration={0.8}
            >
              <div className="group cursor-pointer">
                <div className="relative w-full h-64 lg:h-80 overflow-hidden rounded-lg">
                  <img
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                </div>

                {/* INFO OVERLAY */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                  <h3 className="font-[fontOne] text-2xl lg:text-3xl text-red-600">
                    {location.name}
                  </h3>
                  <p className="text-gray-300 mt-2">{location.description}</p>
                  <p className="text-gray-500 text-sm mt-2 italic">{location.mood}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorldSection;
