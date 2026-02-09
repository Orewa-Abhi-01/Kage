import React, { useLayoutEffect, useRef, lazy, Suspense } from "react";
import { HERO_BOTTOM_TEXT_1, HERO_BOTTOM_TEXT_2 } from "../../data/storyData";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Audio from "./Audio";
import BtmText from "../common/BtmText";
import VolumeButton from "../common/VolumeButton";
import ParticleSystem from "../common/ParticleSystem";
import TransitionLink from "../common/TransitionLink";

// New mesmerizing components
import MesmerizingLogo from "./MesmerizingLogo";

const Marquee = lazy(() => import("./Marquee"));

gsap.registerPlugin(ScrollTrigger);


const Hero = () => {
  const heroLogoRef = useRef(null);
  const katanaRef = useRef(null);
  const videoRef = useRef(null);

  const blackOverlayRef = useRef(null);
  const blackOverlayRef2 = useRef(null);
  const videoWrapperRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray(".title");
      const dusts = gsap.utils.toArray(".dust");

      const video = videoRef.current;

      // initial states
      gsap.set(blackOverlayRef.current, { opacity: 1, pointerEvents: "none" });
      gsap.set(blackOverlayRef2.current, { opacity: 0, pointerEvents: "none" });

      // text inside overlays
      gsap.set(blackOverlayRef.current.querySelector("h1"), {
        opacity: 0,
        y: 20,
      });
      gsap.set(blackOverlayRef2.current.querySelector("h1"), {
        opacity: 0,
        y: 20,
      });

      // world
      gsap.set(videoRef.current, { opacity: 0, filter: "blur(6px)" });
      gsap.set(".title", { opacity: 0, y: "-180%" });
      gsap.set(katanaRef.current, { opacity: 0 });

      const mm = gsap.matchMedia();

      mm.add(
        {
          // define breakpoints
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isDesktop } = context.conditions;

          const introTl = gsap.timeline({ delay: 0.3 });

          // 1. BLACK SCREEN HOLDS
          introTl.to({}, { duration: 1 });

          introTl.to(blackOverlayRef.current.querySelector("h1"), {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          });

          // HOLD TEXT 1
          introTl.to({}, { duration: 0.8 });

          // FADE TEXT 1 OUT
          introTl.to(blackOverlayRef.current.querySelector("h1"), {
            opacity: 0,
            y: -10,
            duration: 0.6,
            ease: "power2.in",
          });

          // FADE OVERLAY 1 TO BLACK
          introTl.to(blackOverlayRef.current, {
            opacity: 0,
            duration: 0.002,
            ease: "power2.inOut",
          });

          // ─────────────────────────────
          // 3. BLACK HOLD BETWEEN TITLES
          // ─────────────────────────────
          // introTl.to({}, { duration: 0.5 });

          // ─────────────────────────────
          // 4. OVERLAY 2 APPEARS
          // ─────────────────────────────
          introTl.to(blackOverlayRef2.current, { opacity: 1 });

          introTl.to(blackOverlayRef2.current.querySelector("h1"), {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          });

          // HOLD TEXT 2
          introTl.to({}, { duration: 0.8 });

          // FADE TEXT 2 OUT
          introTl.to(blackOverlayRef2.current.querySelector("h1"), {
            opacity: 0,
            y: -10,
            duration: 0.6,
            ease: "power2.in",
          });

          // ─────────────────────────────
          // 5. FADE TO WORLD (VIDEO)
          // ─────────────────────────────

          introTl.to(blackOverlayRef2.current, {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
          });

          // NOW THE WORLD IS ALLOWED TO EXIST
          introTl.set(videoWrapperRef.current, {
            visibility: "visible",
          });

          // START VIDEO SAFELY
          introTl.call(() => {
            videoRef.current.currentTime = 0;
            videoRef.current.play();
          });

          // 2. VIDEO APPEARS

          introTl.to(
            video,
            {
              opacity: 1,
              filter: "blur(0px)",
              duration: 2.2,
              ease: "power2.out",
              // onStart: () => video.play(),
            },
            "-=0.4"
          );

          // 4. LETTERS REVEAL
          letters.forEach((letter, i) => {
            introTl.to(
              letter,
              {
                opacity: 1,
                y: 0,
                ease: "power4.out",
                duration: i === 0 || i === 3 ? 1.2 : 0.7,
                delay: i * 0.02,
              },
              "-=1.3"
            );

            introTl.to(
              dusts[i],
              {
                opacity: 1,
                scale: 1,
                y: -20,
                duration: 0.25,
                ease: "power2.out",
              },
              "<"
            );

            introTl.to(
              dusts[i],
              {
                opacity: 0,
                scale: 1.4,
                duration: 0.3,
                ease: "power2.in",
              },
              "<+0.15"
            );
          });

          // 👇 Desktop-only katana animation
          if (isDesktop && katanaRef.current) {
            introTl.fromTo(
              katanaRef.current,
              {
                opacity: 0,
                x: -300,
                y: -200,
              },
              {
                opacity: 1,
                x: -130,
                y: -20,
                duration: 0.9,
                ease: "expo.out",
              },
              "-=0.6"
            );
          }

          introTl.to(letters, {
            scale: 1.03,
            duration: 0.12,
            ease: "power2.out",
          });

          introTl.to(letters, {
            scale: 1,
            duration: 0.12,
            ease: "power2.inOut",
          });

          // micro vibration
          introTl.to(katanaRef.current, {
            x: "+=2",
            y: "-=1",
            repeat: 3,
            yoyo: true,
            duration: 0.04,
          });

          // last STILLNESS
          introTl.to({}, { duration: 1 });
        }
      );
    }, heroLogoRef);

    return () => ctx.revert();
  }, []);

  useGSAP(() => {
    gsap.set(".vdodiv", { "--clip": "80%" });
    gsap.to(".vdodiv", {
      "--clip": "0%",
      duration: 0.1,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: ".home",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        // markers: true //turn off for production
      },
    });
  });

  return (
    <div theme="dark" className="main w-full">
      {/* PIN WRAPPER (Important) */}

      <div className="home-pin-wrapper">
        <section className="home w-full h-screen relative">
          {/* background audio and volume button */}
          <Audio />

          {/* <TransitionLink to="/lore">
            <div className="btmtex absolute bottom-2 lg:bottom-[10%] left-[50%] -translate-x-1/2 z-4 cursor-pointer animate-pulse hover:scale-125 transition-all duration-300  ">
              <h3 className="uppercase font-['FontFour']  lg:text-2xl text-red-900 hover:text-white transition-colors border-2 px-4 py-2 rounded-md bg-black/50">
                StoryLore
              </h3>
            </div>
          </TransitionLink> */}

          {/* Overlay 1 */}
          <div
            ref={blackOverlayRef}
            className="fixed inset-0 bg-black z-9999 flex items-center justify-center"
          >
            <h1 className="font-[fontOne] text-7xl">WHISPERS of the blade</h1>
          </div>

          {/* Overlay 2 */}
          <div
            ref={blackOverlayRef2}
            className="fixed inset-0 bg-black z-9999 flex items-center justify-center"
          >
            <h1 className="font-[fontOne] text-7xl">BREAKS THE SILENCE</h1>
          </div>

          {/* video + logo */}
          <div
            ref={videoWrapperRef}
            style={{ visibility: "hidden" }}
            className="vdodiv w-full h-screen absolute top-0 left-0 bg-black overflow-hidden z-3"
          >
            <video
              ref={videoRef}
              className="absolute w-full h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover perspective-800 blur-xs  "
              src="/videos/hero.mp4"
              // autoPlay
              loop
              muted
            ></video>

            {/* overlay */}
            <div className="absolute inset-0 bg-black/50" />

            <div>
              <img
                src="https://static.wixstatic.com/media/52610a_348b28c4390c48128fd4d5f20e661565~mv2.webp/v1/fill/w_1262,h_710,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/PetalsA%20(1)-min.webp"
                alt=""
                style={{ transform: "rotate(90deg)" }}
                className="animate-spin-slow opacity-45 "
              />
            </div>
            {/* logo */}
            <div
              ref={heroLogoRef}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/8 lg:-translate-y-1/3 perspective-800 herologo"
            >
              <MesmerizingLogo />

              <img
                ref={katanaRef}
                src="/images/kat.png"
                className="object-cover h-[250px] lg:h-[650px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1 opacity-90   "
                alt="kage's katana"
              />
            </div>

            {/* btm left story tagline forescreen*/}
            <BtmText text={HERO_BOTTOM_TEXT_1} position="left" />
          </div>

          {/*marquee behindcontaner */}
          <div className="marqueecontainer w-full h-screen relative overflow-hidden  ">
            {/* <div className="bg-linear-to-b from-to-red-900 h-screen">
              <img
                src="https://i.pinimg.com/736x/62/44/79/6244796bbae89af51f5eae685b6d7e2f.jpg"
                style={{ transform: "rotate(90deg)" }}
                className="w-full h-full object-cover bg opacity-20"
                alt=""
                loading="lazy"
              />
            </div> */}

            {/* Marquee row */}
            {/* <Suspense fallback={<div>Loading...</div>}>
              <Marquee />
            </Suspense> */}

            {/* btm left story tagline */}
            {/* <BtmText text={HERO_BOTTOM_TEXT_2} position="left" /> */}
          </div>
        </section>
      </div>

      {/* 🔥 FOLLOWING SECTIONS (NO ROTATION BUG ANYMORE) */}
    </div>
  );
};

export default Hero;



// import React, { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import MesmerizingLogo from "./MesmerizingLogo";
// import Audio from "./Audio";

// gsap.registerPlugin(ScrollTrigger);

// const Hero = () => {
//   const logoRef = useRef(null);
//   const katanaRef = useRef(null);
//   const videoRef = useRef(null);
//   const videoWrapperRef = useRef(null);
//   const overlay1Ref = useRef(null);
//   const overlay2Ref = useRef(null);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       const letters = logoRef.current.querySelectorAll(".title");

//       // ─── INITIAL STATES ───────────────────────────────
//       gsap.set(videoWrapperRef.current, { visibility: "hidden" });
//       gsap.set(videoRef.current, { opacity: 0, filter: "blur(6px)" });
//       gsap.set(letters, { opacity: 0, y: "-180%" });
//       gsap.set(katanaRef.current, { opacity: 0 });

//       gsap.set(overlay1Ref.current, { opacity: 1, pointerEvents: "none" });
//       gsap.set(overlay2Ref.current, { opacity: 0, pointerEvents: "none" });

//       gsap.set(overlay1Ref.current.querySelector("h1"), { opacity: 0, y: 20 });
//       gsap.set(overlay2Ref.current.querySelector("h1"), { opacity: 0, y: 20 });

//       // ─── MASTER CINEMATIC TIMELINE ────────────────────
//       const tl = gsap.timeline({ delay: 0.3 });

//       // 1. PURE BLACK
//       tl.to({}, { duration: 1 });

//       // 2. TEXT 1
//       tl.to(overlay1Ref.current.querySelector("h1"), {
//         opacity: 1,
//         y: 0,
//         duration: 1,
//         ease: "power2.out",
//       });

//       tl.to({}, { duration: 0.8 });

//       tl.to(overlay1Ref.current.querySelector("h1"), {
//         opacity: 0,
//         y: -10,
//         duration: 0.6,
//         ease: "power2.in",
//       });

//       tl.to(overlay1Ref.current, {
//         opacity: 0,
//         duration: 0.6,
//         ease: "power2.inOut",
//       });

//       // 3. TEXT 2
//       tl.to(overlay2Ref.current, { opacity: 1 });

//       tl.to(overlay2Ref.current.querySelector("h1"), {
//         opacity: 1,
//         y: 0,
//         duration: 1,
//         ease: "power2.out",
//       });

//       tl.to({}, { duration: 0.8 });

//       tl.to(overlay2Ref.current.querySelector("h1"), {
//         opacity: 0,
//         y: -10,
//         duration: 0.6,
//         ease: "power2.in",
//       });

//       tl.to(overlay2Ref.current, {
//         opacity: 0,
//         duration: 1,
//         ease: "power2.inOut",
//       });

//       // 4. WORLD APPEARS
//       tl.set(videoWrapperRef.current, { visibility: "visible" });

//       tl.call(() => {
//         videoRef.current.currentTime = 0;
//         videoRef.current.play();
//       });

//       tl.to(videoRef.current, {
//         opacity: 1,
//         filter: "blur(0px)",
//         duration: 2,
//         ease: "power2.out",
//       });

//       // 5. KAGE FORMS
//       letters.forEach((letter, i) => {
//         tl.to(
//           letter,
//           {
//             opacity: 1,
//             y: 0,
//             duration: i === 0 || i === 3 ? 1.1 : 0.7,
//             ease: "power4.out",
//           },
//           "-=1.2"
//         );
//       });

//       // 6. KATANA INTERRUPTS
//       tl.fromTo(
//         katanaRef.current,
//         { opacity: 0, x: -300, y: -200 },
//         {
//           opacity: 1,
//           x: -130,
//           y: -20,
//           duration: 0.9,
//           ease: "expo.out",
//         },
//         "-=0.6"
//       );

//       // micro tension
//       tl.to(katanaRef.current, {
//         x: "+=2",
//         y: "-=1",
//         duration: 0.04,
//         yoyo: true,
//         repeat: 3,
//       });

//       // 7. STILLNESS
//       tl.to({}, { duration: 1 });
//     });

//     return () => ctx.revert();
//   }, []);

//   return (
//     <div className="relative w-full h-screen bg-black overflow-hidden">
//       <Audio />

//       {/* Overlay 1 */}
//       <div
//         ref={overlay1Ref}
//         className="fixed inset-0 bg-black z-[9999] flex items-center justify-center"
//       >
//         <h1 className="text-white text-7xl font-[fontOne]">
//           WHISPERS OF THE BLADE
//         </h1>
//       </div>

//       {/* Overlay 2 */}
//       <div
//         ref={overlay2Ref}
//         className="fixed inset-0 bg-black z-[9999] flex items-center justify-center"
//       >
//         <h1 className="text-white text-7xl font-[fontOne]">
//           BREAKS THE SILENCE
//         </h1>
//       </div>

//       {/* World */}
//       <div
//         ref={videoWrapperRef}
//         className="absolute inset-0"
//         style={{ visibility: "hidden" }}
//       >
//         <video
//           ref={videoRef}
//           src="/videos/hero.mp4"
//           muted
//           loop
//           className="absolute w-full h-full object-cover"
//         />

//         <div className="absolute inset-0 bg-black/50" />

//         <div className="absolute inset-0 flex items-center justify-center">
//           <MesmerizingLogo ref={logoRef} />
//           <img
//             ref={katanaRef}
//             src="/images/kat.png"
//             alt="katana"
//             className="absolute h-[250px] lg:h-[650px] opacity-90"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;
