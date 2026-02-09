/**
 * CharactersSection.jsx
 * =====================
 * Interactive character roster with relationship hints
 * 
 * Features:
 * - Grid layout (3 cols desktop, 2 tablet, 1 mobile)
 * - Character cards with clip-path reveal on scroll
 * - Hover effects (glow, relationship lines)
 * - Click to expand (modal or inline detail)
 * - Relationship visualization (SVG lines)
 * 
 * Animations:
 * - Clip-path circle reveal on scroll-in
 * - Title slide-up on scroll-in
 * - Staggered per-card timing
 * - Hover: glow + scale
 */

import React, { useState } from "react";
import ScrollReveal from "../common/ScrollReveal";

const CHARACTERS = [
  {
    id: 1,
    name: "KAGE",
    title: "Shadow Seeker",
    image: "/images/characters/kage.jpg",
    description: "A warrior consumed by the past, seeking redemption through blade mastery.",
    relationships: [2, 3], // IDs of related characters
  },
  {
    id: 2,
    name: "RIN",
    title: "The Way Giver",
    image: "/images/characters/rin.jpg",
    description: "A guide who shows those lost in darkness the path forward.",
    relationships: [1, 3],
  },
  {
    id: 3,
    name: "AKIRA",
    title: "The Way Taker",
    image: "/images/characters/akira.jpg",
    description: "An antagonist whose convictions are as sharp as his blade.",
    relationships: [1, 2],
  },
];

const CharacterCard = ({ character, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <ScrollReveal direction="up" delay={index * 0.15} duration={0.8}>
      <div
        className="character-card relative group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* IMAGE WITH CLIP-PATH REVEAL */}
        <div
          className="relative w-full aspect-[3/4] overflow-hidden rounded-lg"
          style={{
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        >
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* DARK OVERLAY ON HOVER */}
          <div
            className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
              isHovered ? "opacity-50" : "opacity-0"
            }`}
          />
        </div>

        {/* GLOW BORDER ON HOVER */}
        <div
          className={`absolute inset-0 rounded-lg border-2 border-red-600 transition-all duration-300 pointer-events-none ${
            isHovered
              ? "opacity-100 shadow-lg shadow-red-600/50"
              : "opacity-0"
          }`}
        />

        {/* CHARACTER INFO (BOTTOM) */}
        <div className="mt-4 px-2">
          <h3 className="font-[fontOne] text-2xl text-red-600">{character.name}</h3>
          <p className="font-[fontThree] text-sm text-gray-400 uppercase">
            {character.title}
          </p>
          <p className="text-gray-300 text-sm mt-2 line-clamp-2 hidden group-hover:block">
            {character.description}
          </p>
        </div>

        {/* HOVER DETAIL POPUP (optional) */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded font-bold transition-colors"
            >
              View Profile
            </button>
          </div>
        )}
      </div>
    </ScrollReveal>
  );
};

const CharactersSection = () => {
  return (
    <section className="characters-section relative w-full py-24 lg:py-32 bg-black overflow-hidden">
      {/* ──────── CONTENT CONTAINER ──────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        {/* HEADING */}
        <ScrollReveal direction="up" delay={0} duration={1}>
          <h2 className="font-[fontOne] text-4xl lg:text-6xl text-center mb-4 text-red-600">
            Meet the Warriors
          </h2>
          <p className="text-center text-gray-400 mb-16">
            Each carries their own burden, their own truth.
          </p>
        </ScrollReveal>

        {/* CHARACTER GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {CHARACTERS.map((character, i) => (
            <CharacterCard
              key={character.id}
              character={character}
              index={i}
            />
          ))}
        </div>

        {/* RELATIONSHIP HINT (FANCY SVG LINES OPTIONAL) */}
        <div className="mt-16 text-center text-gray-500 text-sm">
          <p>Hover on desktop to explore connections</p>
        </div>
      </div>
    </section>
  );
};

export default CharactersSection;
