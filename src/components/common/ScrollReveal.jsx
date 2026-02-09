import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollReveal = ({ children, direction = 'up', delay = 0, duration = 1 }) => {
  const elementRef = useRef();

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Set initial state based on direction
    const initialProps = {
      opacity: 0,
      y: direction === 'up' ? 50 : direction === 'down' ? -50 : 0,
      x: direction === 'left' ? 50 : direction === 'right' ? -50 : 0,
      scale: 0.9,
      rotationX: direction === 'up' ? 15 : 0
    };

    gsap.set(element, initialProps);

    // Create scroll trigger
    ScrollTrigger.create({
      trigger: element,
      start: "top 80%",
      end: "bottom 20%",
      onEnter: () => {
        gsap.to(element, {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          rotationX: 0,
          duration: duration,
          delay: delay,
          ease: "power2.out"
        });
      },
      onLeaveBack: () => {
        gsap.to(element, {
          opacity: 0,
          y: direction === 'up' ? 30 : direction === 'down' ? -30 : 0,
          x: direction === 'left' ? 30 : direction === 'right' ? -30 : 0,
          scale: 0.95,
          rotationX: direction === 'up' ? 10 : 0,
          duration: duration * 0.5,
          ease: "power2.in"
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [direction, delay, duration]);

  return (
    <div ref={elementRef} className="scroll-reveal-element">
      {children}
    </div>
  );
};

export default ScrollReveal;