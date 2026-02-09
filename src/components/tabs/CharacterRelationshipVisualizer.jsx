import React, { useState, useEffect, useRef } from "react";
import { CHARACTERS, CHARACTER_RELATIONSHIPS } from "../../data/storyData";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const CharacterRelationshipVisualizer = () => {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [hoveredRelationship, setHoveredRelationship] = useState(null);
  const svgRef = useRef(null);
  const containerRef = useRef(null);

  // Character positions in a circle
  const characterPositions = CHARACTERS.map((char, index) => {
    const angle = (index / CHARACTERS.length) * 2 * Math.PI - Math.PI / 2;
    const radius = 200;
    return {
      ...char,
      x: 300 + Math.cos(angle) * radius,
      y: 300 + Math.sin(angle) * radius,
    };
  });

  // Get relationship between two characters
  const getRelationship = (fromId, toId) => {
    return CHARACTER_RELATIONSHIPS.find(
      rel => (rel.from === fromId && rel.to === toId) || (rel.from === toId && rel.to === fromId)
    );
  };

  // Handle character click
  const handleCharacterClick = (character) => {
    setSelectedCharacter(selectedCharacter?.id === character.id ? null : character);
  };

  // Get line style based on relationship type
  const getRelationshipStyle = (relationship) => {
    const baseStyle = {
      strokeWidth: Math.max(1, relationship.strength * 1.5),
      stroke: relationship.color,
      opacity: hoveredRelationship === relationship ? 1 : 0.6,
    };

    switch (relationship.type) {
      case 'love':
        return { ...baseStyle, strokeDasharray: 'none' };
      case 'enemies':
        return { ...baseStyle, strokeDasharray: '5,5' };
      case 'rivalry':
        return { ...baseStyle, strokeDasharray: '10,5' };
      case 'alliance':
        return { ...baseStyle, strokeDasharray: 'none' };
      case 'victim':
        return { ...baseStyle, strokeDasharray: '2,2' };
      case 'obsession':
        return { ...baseStyle, strokeDasharray: '15,5,5,5' };
      case 'betrayal':
        return { ...baseStyle, strokeDasharray: '20,5' };
      case 'guardianship':
        return { ...baseStyle, strokeDasharray: 'none' };
      default:
        return baseStyle;
    }
  };

  // GSAP animations
  useGSAP(() => {
    // Animate character nodes on load
    gsap.fromTo(".character-node",
      {
        scale: 0,
        opacity: 0,
        rotation: -180
      },
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 1,
        ease: "back.out(1.7)",
        stagger: 0.1
      }
    );

    // Animate relationship lines with dash effect
    gsap.fromTo(".relationship-line",
      {
        strokeDasharray: (i, target) => {
          // Calculate line length for dash animation
          const x1 = parseFloat(target.getAttribute('x1'));
          const y1 = parseFloat(target.getAttribute('y1'));
          const x2 = parseFloat(target.getAttribute('x2'));
          const y2 = parseFloat(target.getAttribute('y2'));
          const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
          return `${length} ${length}`;
        },
        strokeDashoffset: (i, target) => {
          const x1 = parseFloat(target.getAttribute('x1'));
          const y1 = parseFloat(target.getAttribute('y1'));
          const x2 = parseFloat(target.getAttribute('x2'));
          const y2 = parseFloat(target.getAttribute('y2'));
          const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
          return length;
        },
        opacity: 0
      },
      {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        stagger: 0.2,
        delay: 0.5
      }
    );

    // Pulse animation for selected character
    if (selectedCharacter) {
      gsap.to(`.character-node[data-id="${selectedCharacter.id}"]`, {
        scale: 1.2,
        duration: 0.3,
        ease: "power2.out"
      });

      // Highlight connected relationships
      CHARACTER_RELATIONSHIPS.forEach(rel => {
        if (rel.from === selectedCharacter.id || rel.to === selectedCharacter.id) {
          gsap.to(`.relationship-line[data-rel="${rel.from}-${rel.to}"]`, {
            opacity: 1,
            strokeWidth: rel.strength * 2,
            duration: 0.3
          });
        }
      });
    } else {
      // Reset all nodes and lines
      gsap.to(".character-node", {
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });

      gsap.to(".relationship-line", {
        opacity: 0.6,
        strokeWidth: (i, target) => {
          const rel = CHARACTER_RELATIONSHIPS[i];
          return Math.max(1, rel.strength * 1.5);
        },
        duration: 0.3
      });
    }
  }, [selectedCharacter]);

  return (
    <main className="w-full min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-900/10 to-black"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,69,19,0.1)_0%,transparent_70%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-['FontSix'] mb-4">
            Character Relationships
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Explore the complex web of connections between the characters in KAGE's world.
            Click on characters to see their relationships highlighted.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 p-4 bg-white/5 rounded-xl backdrop-blur-sm">
          {[
            { type: 'love', label: 'Love', color: '#ff6b6b' },
            { type: 'enemies', label: 'Enemies', color: '#dc143c' },
            { type: 'rivalry', label: 'Rivalry', color: '#ffa500' },
            { type: 'alliance', label: 'Alliance', color: '#ffd700' },
            { type: 'victim', label: 'Victim', color: '#8b0000' },
            { type: 'obsession', label: 'Obsession', color: '#daa520' },
            { type: 'betrayal', label: 'Betrayal', color: '#696969' },
            { type: 'guardianship', label: 'Guardianship', color: '#ff6347' }
          ].map(({ type, label, color }) => (
            <div key={type} className="flex items-center gap-2">
              <div
                className="w-4 h-1 rounded"
                style={{ backgroundColor: color }}
              ></div>
              <span className="text-sm text-gray-300">{label}</span>
            </div>
          ))}
        </div>

        {/* Relationship Visualizer */}
        <div
          ref={containerRef}
          className="relative w-full max-w-4xl mx-auto aspect-square"
        >
          <svg
            ref={svgRef}
            viewBox="0 0 600 600"
            className="w-full h-full"
          >
            {/* Relationship Lines */}
            {CHARACTER_RELATIONSHIPS.map((rel, index) => {
              const fromChar = characterPositions.find(c => c.id === rel.from);
              const toChar = characterPositions.find(c => c.id === rel.to);

              if (!fromChar || !toChar) return null;

              const style = getRelationshipStyle(rel);

              return (
                <g key={`${rel.from}-${rel.to}`}>
                  <line
                    x1={fromChar.x}
                    y1={fromChar.y}
                    x2={toChar.x}
                    y2={toChar.y}
                    className="relationship-line cursor-pointer"
                    data-rel={`${rel.from}-${rel.to}`}
                    {...style}
                    onMouseEnter={() => setHoveredRelationship(rel)}
                    onMouseLeave={() => setHoveredRelationship(null)}
                  />
                  {/* Relationship strength indicator */}
                  <circle
                    cx={(fromChar.x + toChar.x) / 2}
                    cy={(fromChar.y + toChar.y) / 2}
                    r={rel.strength * 2}
                    fill={rel.color}
                    opacity={hoveredRelationship === rel ? 0.8 : 0.3}
                    className="pointer-events-none"
                  />
                </g>
              );
            })}

            {/* Character Nodes */}
            {characterPositions.map((character) => (
              <g
                key={character.id}
                className="character-node cursor-pointer"
                data-id={character.id}
                onClick={() => handleCharacterClick(character)}
              >
                {/* Character Circle */}
                <circle
                  cx={character.x}
                  cy={character.y}
                  r="40"
                  fill={selectedCharacter?.id === character.id ? "#dc143c" : "#1a1a1a"}
                  stroke={selectedCharacter?.id === character.id ? "#ff6b6b" : "#666"}
                  strokeWidth="2"
                  className="transition-all duration-300 hover:stroke-red-400"
                />

                {/* Character Image/Icon */}
                <image
                  x={character.x - 25}
                  y={character.y - 25}
                  width="50"
                  height="50"
                  href={character.image}
                  clipPath="circle()"
                  className="pointer-events-none"
                />

                {/* Character Name */}
                <text
                  x={character.x}
                  y={character.y + 60}
                  textAnchor="middle"
                  className="text-sm font-medium fill-white pointer-events-none"
                  style={{ fontFamily: 'FontSix' }}
                >
                  {character.name.split(' — ')[0]}
                </text>

<br />
                {/* Role */}
                <text
                  x={character.x}
                  y={character.y + 75}
                  textAnchor="middle"
                  className="text-xs fill-gray-400 pointer-events-none"
                >
                  {character.role}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Character Details Panel */}
        {selectedCharacter && (
          <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm max-w-2xl mx-auto">
            <div className="flex items-start gap-6">
              <img
                src={selectedCharacter.image}
                alt={selectedCharacter.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-red-500"
              />
              <div className="flex-1">
                <h3 className="text-xl font-['FontSix'] mb-2">{selectedCharacter.name}</h3>
                <p className="text-red-400 text-sm mb-3 italic">"{selectedCharacter.line}"</p>
                <p className="text-gray-300 text-sm leading-relaxed">{selectedCharacter.description}</p>

                {/* Connected Relationships */}
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-200 mb-2">Relationships:</h4>
                  <div className="flex flex-wrap gap-2">
                    {CHARACTER_RELATIONSHIPS
                      .filter(rel => rel.from === selectedCharacter.id || rel.to === selectedCharacter.id)
                      .map(rel => {
                        const otherChar = CHARACTERS.find(c =>
                          c.id === (rel.from === selectedCharacter.id ? rel.to : rel.from)
                        );
                        return (
                          <div
                            key={`${rel.from}-${rel.to}`}
                            className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs"
                          >
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: rel.color }}
                            ></div>
                            <span className="text-gray-300 capitalize">{rel.type}</span>
                            <span className="text-gray-400">→</span>
                            <span className="text-white">{otherChar?.name.split(' — ')[0]}</span>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Relationship Details Tooltip */}
        {hoveredRelationship && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-20 p-4 bg-black/90 border border-white/20 rounded-lg backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: hoveredRelationship.color }}
              ></div>
              <div>
                <p className="text-white font-medium capitalize">{hoveredRelationship.type}</p>
                <p className="text-gray-300 text-sm">{hoveredRelationship.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default CharacterRelationshipVisualizer;