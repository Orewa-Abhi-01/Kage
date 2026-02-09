import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const AtmosphericLighting = () => {
  const lightRef = useRef();

  useEffect(() => {
    const light = lightRef.current;
    if (!light) return;

    // Mouse-following light effect
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth) * 100;
      const y = (clientY / window.innerHeight) * 100;

      gsap.to(light, {
        x: `${x}%`,
        y: `${y}%`,
        duration: 0.8,
        ease: "power2.out"
      });
    };

    // Pulsing animation
    gsap.to(light, {
      scale: 1.2,
      opacity: 0.8,
      duration: 2,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={lightRef}
      className="fixed inset-0 pointer-events-none z-5"
      style={{
        background: 'radial-gradient(circle at center, rgba(220, 38, 38, 0.15) 0%, rgba(220, 38, 38, 0.05) 50%, transparent 70%)',
        transform: 'translate(-50%, -50%)',
        width: '800px',
        height: '800px',
        left: '50%',
        top: '50%'
      }}
    />
  );
};

export default AtmosphericLighting;