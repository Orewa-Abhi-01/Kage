import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SectionCreator = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[80vh] bg-black flex items-center px-6 lg:px-20"
    >
      <div className="max-w-3xl">
        <p
          ref={textRef}
          className="text-white/80 text-xl leading-relaxed font-light"
        >
          I design cinematic digital experiences where code, motion,
          and story move with intention.
          <br /><br />
          KAGE is not a project template —
          it is an authored world built to explore
          interactive storytelling on the web.
          <br /><br />
          I work at the intersection of frontend engineering,
          creative direction, and narrative design.
        </p>
      </div>
    </section>
  );
};

export default SectionCreator;
