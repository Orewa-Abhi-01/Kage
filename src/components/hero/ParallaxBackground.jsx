import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParallaxBackground = () => {
  const bgRef = useRef();

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;

    // Create multiple background layers
    const layers = [
      {
        image: 'https://i.pinimg.com/736x/62/44/79/6244796bbae89af51f5eae685b6d7e2f.jpg',
        speed: 0.2,
        opacity: 0.1,
        blur: 'blur(2px)',
        scale: 1.1
      },
      {
        image: 'https://i.pinimg.com/736x/ca/41/b1/ca41b1e61c965299a5aa184d0140844a.jpg',
        speed: 0.4,
        opacity: 0.15,
        blur: 'blur(1px)',
        scale: 1.05
      },
      {
        image: 'https://static.wixstatic.com/media/52610a_348b28c4390c48128fd4d5f20e661565~mv2.webp/v1/fill/w_1262,h_710,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/PetalsA%20(1)-min.webp',
        speed: 0.6,
        opacity: 0.08,
        blur: 'none',
        scale: 1.02
      }
    ];

    layers.forEach((layer) => {
      const layerElement = document.createElement('div');
      layerElement.className = 'absolute inset-0 bg-cover bg-center';
      layerElement.style.backgroundImage = `url(${layer.image})`;
      layerElement.style.opacity = layer.opacity;
      layerElement.style.filter = layer.blur;
      layerElement.style.transform = `scale(${layer.scale}) rotate(${Math.random() * 10 - 5}deg)`;

      bg.appendChild(layerElement);

      // Parallax scroll effect
      gsap.to(layerElement, {
        y: `-${layer.speed * 100}%`,
        ease: "none",
        scrollTrigger: {
          trigger: bg,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      // Subtle rotation on scroll
      gsap.to(layerElement, {
        rotation: `+=${layer.speed * 20}`,
        ease: "none",
        scrollTrigger: {
          trigger: bg,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });

    // Mouse parallax effect
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPercent = (clientX / window.innerWidth - 0.5) * 2;
      const yPercent = (clientY / window.innerHeight - 0.5) * 2;

      gsap.to(bg.children, {
        x: xPercent * 20,
        y: yPercent * 20,
        duration: 1,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (bg) {
        while (bg.firstChild) {
          bg.removeChild(bg.firstChild);
        }
      }
    };
  }, []);

  return (
    <div
      ref={bgRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
};

export default ParallaxBackground;