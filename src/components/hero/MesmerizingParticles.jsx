import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const MesmerizingParticles = () => {
  const containerRef = useRef();
  const particlesRef = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create multiple particle layers
    const particleTypes = [
      { count: 50, size: '2px', color: 'rgba(220, 38, 38, 0.6)', speed: 0.5, type: 'blood' },
      { count: 30, size: '1px', color: 'rgba(255, 255, 255, 0.4)', speed: 0.3, type: 'ash' },
      { count: 20, size: '3px', color: 'rgba(139, 69, 19, 0.5)', speed: 0.2, type: 'embers' },
      { count: 15, size: '4px', color: 'rgba(255, 69, 0, 0.8)', speed: 0.8, type: 'sparks' }
    ];

    particleTypes.forEach(({ count, size, color, speed, type }) => {
      for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = `absolute rounded-full pointer-events-none particle-${type}`;
        particle.style.width = size;
        particle.style.height = size;
        particle.style.backgroundColor = color;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';

        container.appendChild(particle);
        particlesRef.current.push(particle);

        // Animate particle
        gsap.set(particle, {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          opacity: Math.random() * 0.8 + 0.2
        });

        // Floating animation
        gsap.to(particle, {
          y: `-=${Math.random() * 100 + 50}`,
          x: `+=${Math.random() * 50 - 25}`,
          rotation: Math.random() * 360,
          duration: Math.random() * 10 + 5,
          ease: "none",
          repeat: -1,
          yoyo: true
        });

        // Opacity pulsing
        gsap.to(particle, {
          opacity: Math.random() * 0.3 + 0.1,
          duration: Math.random() * 3 + 2,
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true
        });
      }
    });

    // Mouse interaction
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      particlesRef.current.forEach((particle) => {
        const rect = particle.getBoundingClientRect();
        const particleX = rect.left + rect.width / 2;
        const particleY = rect.top + rect.height / 2;

        const distance = Math.sqrt(
          Math.pow(clientX - particleX, 2) + Math.pow(clientY - particleY, 2)
        );

        if (distance < 150) {
          const force = (150 - distance) / 150;
          gsap.to(particle, {
            x: `+=${(particleX - clientX) * force * 0.1}`,
            y: `+=${(particleY - clientY) * force * 0.1}`,
            duration: 0.3,
            ease: "power2.out"
          });
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      particlesRef.current.forEach(particle => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      });
      particlesRef.current = [];
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-10 overflow-hidden"
    />
  );
};

export default MesmerizingParticles;