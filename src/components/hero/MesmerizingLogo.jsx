// import React, { useRef, useEffect } from 'react';
// import gsap from 'gsap';

// const MesmerizingLogo = ({ letters = ["K", "A", "G", "E"] }) => {
//   const logoRef = useRef();
//   const lettersRef = useRef([]);

//   useEffect(() => {
//     const logo = logoRef.current;
//     if (!logo) return;

//     const ctx = gsap.context(() => {
//       // Initial setup - letters start far above and invisible
//       gsap.set(".mesmerizing-letter", {
//         opacity: 0,
//         y: "-200%",
//         rotationX: -90,
//         transformOrigin: "center bottom"
//       });

//       gsap.set(".mesmerizing-glow", {
//         opacity: 0,
//         scale: 0
//       });

//       // Dramatic entrance animation
//       const tl = gsap.timeline({ delay: 0.5 });

//       letters.forEach((letter, index) => {
//         const letterElement = lettersRef.current[index];
//         const glowElement = letterElement?.querySelector('.mesmerizing-glow');

//         // Letter entrance with 3D flip
//         tl.to(letterElement, {
//           opacity: 1,
//           y: 0,
//           rotationX: 0,
//           duration: 0.8,
//           ease: "back.out(1.7)",
//           delay: index * 0.1
//         }, 0);

//         // Glow effect
//         if (glowElement) {
//           tl.to(glowElement, {
//             opacity: 0.8,
//             scale: 1.2,
//             duration: 0.6,
//             ease: "power2.out"
//           }, `-=${0.6 - index * 0.1}`);
//         }

//         // Subtle breathing animation
//         tl.to(letterElement, {
//           scale: 1.05,
//           duration: 2,
//           ease: "power2.inOut",
//           yoyo: true,
//           repeat: -1,
//           delay: 1
//         }, `-=${0.4 - index * 0.1}`);
//       });

//       // Continuous glow pulsing
//       gsap.to(".mesmerizing-glow", {
//         opacity: 0.6,
//         scale: 1.3,
//         duration: 3,
//         ease: "power2.inOut",
//         yoyo: true,
//         repeat: -1,
//         delay: 2
//       });

//       // Mouse interaction - letters follow cursor slightly
//       const handleMouseMove = (e) => {
//         const { clientX, clientY } = e;
//         const centerX = window.innerWidth / 2;
//         const centerY = window.innerHeight / 2;

//         const moveX = (clientX - centerX) * 0.02;
//         const moveY = (clientY - centerY) * 0.02;

//         gsap.to(logo, {
//           x: moveX,
//           y: moveY,
//           duration: 0.8,
//           ease: "power2.out"
//         });
//       };

//       window.addEventListener('mousemove', handleMouseMove);

//       return () => {
//         window.removeEventListener('mousemove', handleMouseMove);
//       };
//     }, logo);

//     return () => ctx.revert();
//   }, [letters]);

//   return (
//     <div
//       ref={logoRef}
//       className="flex items-center justify-center relative"
//     >
//       {letters.map((letter, index) => (
//         <div
//           key={index}
//           ref={el => lettersRef.current[index] = el}
//           className="mesmerizing-letter relative"
//           style={{
//             perspective: '1000px',
//             transformStyle: 'preserve-3d'
//           }}
//         >
//           {/* Glow effect */}
//           <div
//             className="mesmerizing-glw absolute inset-0 rounded-lg blur-xl"
//             // style={{
//             //   background: 'radial-gradient(circle, rgba(220, 38, 38, 0.4) 0%, transparent 70%)',
//             //   zIndex: -1
//             // }}
//           />

//           {/* Main letter */}
//           <h1
//             className={`font-bold font-['FontSix'] text-[20vw] title lg:text-[15vw] select-none ${
//               index === 0 || index === 2 ? "z-3" : ""
//             }`}
//             // style={{
//             //   textShadow: `
//             //     0 0 20px rgba(220, 38, 38, 0.8),
//             //     0 0 40px rgba(220, 38, 38, 0.6),
//             //     0 0 60px rgba(220, 38, 38, 0.4),
//             //     0 0 80px rgba(220, 38, 38, 0.2)
//             //   `,
//             //   filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.5))'
//             // }}
//           >
//             {letter}
//           </h1>

//           {/* Particle trail effect */}
//           <div className="absolute inset-0 pointer-events-none">
//             {[...Array(5)].map((_, i) => (
//               <div
//                 key={i}
//                 className="absolute w-1 h-1 bg-red-500 rounded-full opacity-60"
//                 style={{
//                   left: `${20 + i * 15}%`,
//                   top: `${30 + Math.random() * 40}%`,
//                   animation: `float 3s ease-in-out infinite ${i * 0.2}s`
//                 }}
//               />
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default MesmerizingLogo;



import React, { forwardRef } from "react";

const MesmerizingLogo = forwardRef(
  ({ letters = ["K", "A", "G", "E"] }, ref) => {
    return (
      <div
        ref={ref}
        className="flex items-center justify-center relative"
      >
        {letters.map((letter, index) => (
          <h1
            key={index}
            className="title font-bold font-['FontSix'] text-[20vw] lg:text-[15vw] select-none"
            style={{
              opacity: 0,
              transform: "translateY(-180%)",
            }}
          >
            {letter}
          </h1>
        ))}
      </div>
    );
  }
);

export default MesmerizingLogo;
