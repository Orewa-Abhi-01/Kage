import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const AtmosphericFog = () => {
  const fogRef = useRef();

  useEffect(() => {
    const fog = fogRef.current;
    if (!fog) return;

    // Create multiple fog layers
    const fogLayers = [
      { opacity: 0.1, scale: 1.2, duration: 20, delay: 0 },
      { opacity: 0.08, scale: 1.5, duration: 25, delay: 5 },
      { opacity: 0.05, scale: 1.8, duration: 30, delay: 10 }
    ];

    fogLayers.forEach((layer, index) => {
      const fogElement = document.createElement('div');
      fogElement.className = 'absolute inset-0 pointer-events-none';
      fogElement.style.background = `
        radial-gradient(ellipse at center,
          rgba(0, 0, 0, ${layer.opacity}) 0%,
          rgba(139, 69, 19, ${layer.opacity * 0.5}) 30%,
          rgba(220, 38, 38, ${layer.opacity * 0.3}) 60%,
          transparent 80%
        )
      `;
      fogElement.style.transform = `scale(${layer.scale})`;
      fogElement.style.transformOrigin = 'center center';

      fog.appendChild(fogElement);

      // Animate fog movement
      gsap.set(fogElement, {
        x: Math.random() * 200 - 100,
        y: Math.random() * 200 - 100,
        rotation: Math.random() * 360
      });

      gsap.to(fogElement, {
        x: `+=${Math.random() * 100 - 50}`,
        y: `+=${Math.random() * 100 - 50}`,
        rotation: `+=${Math.random() * 60 - 30}`,
        duration: layer.duration,
        ease: "none",
        repeat: -1,
        yoyo: true,
        delay: layer.delay
      });

      // Opacity pulsing
      gsap.to(fogElement, {
        opacity: layer.opacity * 1.5,
        duration: layer.duration / 2,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
        delay: layer.delay
      });
    });

    return () => {
      if (fog) {
        while (fog.firstChild) {
          fog.removeChild(fog.firstChild);
        }
      }
    };
  }, []);

  return (
    <div
      ref={fogRef}
      className="fixed inset-0 pointer-events-none z-5"
    />
  );
};

export default AtmosphericFog;