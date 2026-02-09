import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SectionWorld = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.1,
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
      className="relative w-full min-h-screen bg-black flex items-center px-6 lg:px-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

        {/* LEFT — VISUAL ANCHOR */}
        <div ref={imageRef} className="flex justify-center">
          <img
            src="/images/kage-world.jpg" // ← still frame or AI image
            alt="World of Kage"
            className="w-full max-w-md object-contain opacity-90"
          />
        </div>

        {/* RIGHT — LORE */}
        <div ref={textRef} className="max-w-xl">
          <p className="text-white/80 text-lg leading-relaxed font-light">
            <span className="block mb-4 text-white font-medium">
              He does not seek wars.
            </span>

            Wars remember him.
            <br /><br />

            Born from broken oaths and quiet rage,
            <br />
            KAGE walks the line between legend and exile.
            <br /><br />

            This is not a story.
            <br />
            This is an origin.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SectionWorld;
