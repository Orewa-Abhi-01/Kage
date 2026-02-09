// src/components/sections/FeaturesSection.jsx
import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FeaturesSection = () => {
  const sectionRef = useRef();

  useGSAP(() => {
    gsap.from(".feature-card", {
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    });
  });

  const features = [
    {
      title: "Blood-Katana Combat",
      desc: "Master fluid swordplay with supernatural abilities.",
      // img: "/images/features/combat.jpg",
      img: "https://i.pinimg.com/1200x/3b/8f/5c/3b8f5cfcd73569fc485e2e2b53852140.jpg"
    },
    {
      title: "Cursed Realms",
      desc: "Explore haunted lands filled with ancient secrets.",
      // img: "/images/features/world.jpg",
      img: "https://i.pinimg.com/1200x/0e/c3/27/0ec3270a1c6e177295117cd797dc07ea.jpg",
    },
    {
      title: "Shadow Powers",
      desc: "Unleash darkness-based abilities to turn the tide.",
      img:"https://i.pinimg.com/1200x/3b/8f/5c/3b8f5cfcd73569fc485e2e2b53852140.jpg"
    },
  ];

  return (
    <div ref={sectionRef} className="features-section w-full min-h-screen bg-black text-white py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-['FontThree'] text-4xl md:text-6xl text-center mb-16 text-red-400">
          Unleash the Shadow
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card bg-gray-900 p-6 rounded-lg hover:bg-red-900/20 transition-all duration-300
            ease-in-out">
              <img src={feature.img} alt={feature.title}
              style={{ transform:"rotate(90deg)"}}
              className="w-full h-48 object-cover rounded mb-4" loading="lazy" />
              <h3 className="font-['FontFour'] text-2xl mb-2">{feature.title}</h3>
              <p className="font-['FontSix'] text-lg">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;