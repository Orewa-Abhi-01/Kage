import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ParticleSystem = ({
  particleCount = 50,
  particleType = "ash", // ash, snow, sparks, blood, energy
  intensity = 1,
  speed = 1,
  size = 1,
  color = "rgba(139, 69, 19, 0.6)",
  className = "",
  mouseInteraction = true // New prop for mouse interaction
}) => {
  const containerRef = useRef(null);
  const particlesRef = useRef([]);
  const [particles, setParticles] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const particleKey = useRef(0);

  // Particle configurations for different types
  const particleConfigs = {
    ash: {
      size: [1, 3],
      opacity: [0.1, 0.4],
      speed: [0.5, 2],
      drift: [-0.5, 0.5],
      lifetime: [8000, 15000],
      shape: "circle"
    },
    snow: {
      size: [2, 4],
      opacity: [0.3, 0.8],
      speed: [0.3, 1],
      drift: [-1, 1],
      lifetime: [10000, 20000],
      shape: "circle"
    },
    sparks: {
      size: [1, 2],
      opacity: [0.6, 1],
      speed: [1, 3],
      drift: [-2, 2],
      lifetime: [1000, 3000],
      shape: "circle"
    },
    blood: {
      size: [1, 2],
      opacity: [0.4, 0.8],
      speed: [0.8, 2.5],
      drift: [-1.5, 1.5],
      lifetime: [5000, 10000],
      shape: "circle"
    },
    energy: {
      size: [2, 5],
      opacity: [0.2, 0.6],
      speed: [0.2, 1],
      drift: [-0.3, 0.3],
      lifetime: [12000, 18000],
      shape: "circle"
    }
  };

  const config = particleConfigs[particleType] || particleConfigs.ash;

  // Mouse interaction
  useEffect(() => {
    if (!mouseInteraction) return;

    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, [mouseInteraction]);

  // Initialize particles
  useEffect(() => {
    particleKey.current += 1; // Force regeneration
    const newParticles = [];
    for (let i = 0; i < particleCount * intensity; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: (config.size[0] + Math.random() * (config.size[1] - config.size[0])) * size,
        opacity: config.opacity[0] + Math.random() * (config.opacity[1] - config.opacity[0]),
        speed: (config.speed[0] + Math.random() * (config.speed[1] - config.speed[0])) * speed,
        drift: config.drift[0] + Math.random() * (config.drift[1] - config.drift[0]),
        lifetime: config.lifetime[0] + Math.random() * (config.lifetime[1] - config.lifetime[0]),
        shape: config.shape,
        rotation: Math.random() * 360
      });
    }
    setParticles(newParticles);
  }, [particleCount, particleType, intensity, speed, size]);

  // Animate particles with GSAP
  useGSAP(() => {
    if (!containerRef.current || particles.length === 0) return;

    particles.forEach((particle, index) => {
      const particleElement = particlesRef.current[index];
      if (!particleElement) return;

      // Create a timeline for this particle
      const tl = gsap.timeline({ repeat: -1, yoyo: false });

      // Initial position
      gsap.set(particleElement, {
        x: `${particle.x}%`,
        y: `${particle.y}%`,
        scale: particle.size / 10,
        rotation: particle.rotation,
        opacity: 0
      });

      // Mouse interaction effect
      if (mouseInteraction) {
        gsap.to(particleElement, {
          x: `+=${(mousePos.x - 50) * 0.1}%`,
          y: `+=${(mousePos.y - 50) * 0.1}%`,
          duration: 0.5,
          ease: "power2.out"
        });
      }

      // Fade in
      tl.to(particleElement, {
        opacity: particle.opacity,
        duration: 0.5,
        ease: "power2.out"
      });

      // Main movement animation
      tl.to(particleElement, {
        y: `+=${100 + Math.random() * 50}%`,
        x: `+=${particle.drift * 20}%`,
        rotation: `+=${180 + Math.random() * 180}`,
        duration: particle.lifetime / 1000,
        ease: "none"
      }, "-=0.3");

      // Fade out
      tl.to(particleElement, {
        opacity: 0,
        duration: 1,
        ease: "power2.in"
      });

      // Reset position for continuous effect
      tl.set(particleElement, {
        y: `-10%`,
        x: `${Math.random() * 100}%`,
        rotation: Math.random() * 360
      });
    });

    // Cleanup function
    return () => {
      gsap.killTweensOf(particlesRef.current);
    };
  }, [particles, mousePos, mouseInteraction]);

  const getParticleStyle = (particle) => {
    const baseStyle = {
      position: 'absolute',
      pointerEvents: 'none',
      willChange: 'transform, opacity'
    };

    switch (particle.shape) {
      case 'circle':
        return {
          ...baseStyle,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          borderRadius: '50%',
          backgroundColor: color,
          boxShadow: particleType === 'sparks' ? `0 0 ${particle.size}px ${color}` : 'none'
        };
      case 'square':
        return {
          ...baseStyle,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          backgroundColor: color
        };
      default:
        return baseStyle;
    }
  };

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      style={{ zIndex: 1 }}
    >
      {particles.map((particle, index) => (
        <div
          key={particle.id}
          ref={el => particlesRef.current[index] = el}
          style={getParticleStyle(particle)}
        />
      ))}
    </div>
  );
};

export default ParticleSystem;