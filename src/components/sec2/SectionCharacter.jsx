import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const traits = [
  { label: "Name", value: "KAGE" },
  { label: "Existence", value: "Exile between myth and memory" },
  { label: "Code", value: "Silence over honor" },
  { label: "Weapon", value: "A blade bound by oath" },
  { label: "Fear", value: "Not death — remembrance" },
];

const SectionCharacter = () => {
  const sectionRef = useRef(null);
  const listRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        listRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-black flex items-center px-6 lg:px-20"
    >
      <div className="w-full max-w-4xl mx-auto">

        {/* SECTION TITLE (SUBTLE) */}
        <h2 className="text-white/40 text-sm tracking-widest uppercase mb-12">
          The Character
        </h2>

        {/* CHARACTER GRID */}
        <div
          ref={listRef}
          className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-16"
        >
          {traits.map((item, index) => (
            <div key={index}>
              <p className="text-white/40 text-xs tracking-widest uppercase mb-2">
                {item.label}
              </p>
              <p className="text-white text-lg font-light leading-snug">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* FINAL LINE */}
        <div className="mt-24 max-w-xl">
          <p className="text-white/70 text-lg leading-relaxed">
            KAGE does not walk toward destiny.  
            Destiny retreats when he arrives.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SectionCharacter;
