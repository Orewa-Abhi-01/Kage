/**
 * HeroSection.jsx
 * ===============
 * Cinematic intro experience (8–10 seconds)
 * 
 * Flow:
 * 1. Black screen with overlay text (GSAP timeline)
 * 2. Video fades in behind
 * 3. Logo letters reveal with dust bursts
 * 4. Katana slides in with micro-vibration
 * 5. Audio plays
 * 6. Story tagline appears
 * 7. Scroll hint (subtle, bottom-right)
 * 
 * Technical:
 * - Pinned scroll (pin hero for full view time)
 * - GSAP timeline with useLayoutEffect
 * - ScrollTrigger for clip-path reveal
 * - ParticleSystem for dust bursts
 */

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Import existing components
import MesmerizingLogo from "../hero/MesmerizingLogo";
import Audio from "../hero/Audio";
import VolumeButton from "../common/VolumeButton";
import BtmText from "../common/BtmText";
import ParticleSystem from "../common/ParticleSystem";
import AtmosphericFog from "../hero/AtmosphericFog";

const HeroSection = () => {
  const heroRef = useRef(null);
  const blackOverlay1Ref = useRef(null);
  const blackOverlay2Ref = useRef(null);
  const videoWrapperRef = useRef(null);
  const videoRef = useRef(null);
  const heroLogoRef = useRef(null);
  const katanaRef = useRef(null);

  /**
   * Main GSAP timeline:
   * - Orchestrates all hero intro animations
   * - Runs on component mount
   * - Reverts on unmount
   */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray(".title");
      const dusts = gsap.utils.toArray(".dust");
      const video = videoRef.current;

      // ──────── INITIAL STATES ────────
      gsap.set(blackOverlay1Ref.current, { opacity: 1, pointerEvents: "none" });
      gsap.set(blackOverlay2Ref.current, { opacity: 0, pointerEvents: "none" });
      gsap.set(blackOverlay1Ref.current.querySelector("h1"), {
        opacity: 0,
        y: 20,
      });
      gsap.set(blackOverlay2Ref.current.querySelector("h1"), {
        opacity: 0,
        y: 20,
      });
      gsap.set(videoRef.current, { opacity: 0, filter: "blur(6px)" });
      gsap.set(".title", { opacity: 0, y: "-180%" });
      gsap.set(katanaRef.current, { opacity: 0 });

      // ──────── RESPONSIVE LOGIC ────────
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isDesktop } = context.conditions;
          const introTl = gsap.timeline({ delay: 0.3 });

          // ──── 1. FIRST TEXT OVERLAY (BLACK SCREEN) ────
          introTl.to({}, { duration: 1 }); // hold
          introTl.to(blackOverlay1Ref.current.querySelector("h1"), {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          });
          introTl.to({}, { duration: 0.8 }); // hold
          introTl.to(blackOverlay1Ref.current.querySelector("h1"), {
            opacity: 0,
            y: -10,
            duration: 0.6,
            ease: "power2.in",
          });
          introTl.to(blackOverlay1Ref.current, {
            opacity: 0,
            duration: 0.002,
          });

          // ──── 2. SECOND TEXT OVERLAY ────
          introTl.to(blackOverlay2Ref.current, { opacity: 1 });
          introTl.to(blackOverlay2Ref.current.querySelector("h1"), {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          });
          introTl.to({}, { duration: 0.8 }); // hold
          introTl.to(blackOverlay2Ref.current.querySelector("h1"), {
            opacity: 0,
            y: -10,
            duration: 0.6,
            ease: "power2.in",
          });

          // ──── 3. FADE TO WORLD (VIDEO) ────
          introTl.to(blackOverlay2Ref.current, {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
          });
          introTl.set(videoWrapperRef.current, { visibility: "visible" });
          introTl.call(() => {
            if (videoRef.current) {
              videoRef.current.currentTime = 0;
              videoRef.current.play();
            }
          });

          // ──── 4. VIDEO REVEAL ────
          introTl.to(
            video,
            {
              opacity: 1,
              filter: "blur(0px)",
              duration: 2.2,
              ease: "power2.out",
            },
            "-=0.4"
          );

          // ──── 5. LETTERS REVEAL WITH DUST ────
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

            // Dust burst on letter land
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

          // ──── 6. KATANA (DESKTOP ONLY) ────
          if (isDesktop && katanaRef.current) {
            introTl.fromTo(
              katanaRef.current,
              { opacity: 0, x: -300, y: -200 },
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

          // ──── 7. IMPACT FEEL (SCALE PULSE) ────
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

          // ──── 8. MICRO VIBRATION (KATANA) ────
          if (katanaRef.current) {
            introTl.to(katanaRef.current, {
              x: "+=2",
              y: "-=1",
              repeat: 3,
              yoyo: true,
              duration: 0.04,
            });
          }

          // ──── 9. FINAL STILLNESS ────
          introTl.to({}, { duration: 1 });
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  /**
   * Scroll clip-path animation
   * As user scrolls down, video clip-path expands and fills screen
   */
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
        // markers: true, // uncomment for debugging
      },
    });
  });

  return (
    <div ref={heroRef} className="home relative w-full h-screen">
      {/* ══════ AUDIO & VOLUME BUTTON ══════ */}
      <Audio />

      {/* ══════ OVERLAY 1: FIRST TEXT ══════ */}
      <div
        ref={blackOverlay1Ref}
        className="fixed inset-0 bg-black z-[9999] flex items-center justify-center pointer-events-none"
      >
        <h1 className="font-[fontOne] text-4xl md:text-7xl text-center px-4">
          WHISPERS of the blade
        </h1>
      </div>

      {/* ══════ OVERLAY 2: SECOND TEXT ══════ */}
      <div
        ref={blackOverlay2Ref}
        className="fixed inset-0 bg-black z-[9999] flex items-center justify-center pointer-events-none"
      >
        <h1 className="font-[fontOne] text-4xl md:text-7xl text-center px-4">
          BREAKS THE SILENCE
        </h1>
      </div>

      {/* ══════ VIDEO + LOGO WRAPPER ══════ */}
      <div
        ref={videoWrapperRef}
        style={{ visibility: "hidden" }}
        className="vdodiv w-full h-screen absolute top-0 left-0 bg-black overflow-hidden z-30"
      >
        {/* VIDEO BACKGROUND */}
        <video
          ref={videoRef}
          className="absolute w-full h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover"
          src="/videos/hero.mp4"
          loop
          muted
          playsInline
        />

        {/* DARK OVERLAY ON VIDEO */}
        <div className="absolute inset-0 bg-black/50" />

        {/* ATMOSPHERIC FOG */}
        <AtmosphericFog />

        {/* LOGO CONTAINER */}
        <div
          ref={heroLogoRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 lg:-translate-y-1/3 herologo"
        >
          {/* KAGE LETTERS */}
          <MesmerizingLogo />

          {/* KATANA IMAGE */}
          <img
            ref={katanaRef}
            src="/images/kat.png"
            className="object-cover h-[250px] lg:h-[650px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 opacity-90"
            alt="Kage's katana"
          />
        </div>

        {/* VOLUME BUTTON */}
        <VolumeButton />

        {/* BOTTOM-LEFT STORY TAGLINE */}
        <BtmText
          text="In a world consumed by chaos, a shadow awakens. The legend of KAGE begins."
          position="left"
        />

        {/* SCROLL HINT (BOTTOM-RIGHT) */}
        <div className="absolute bottom-4 right-4 text-gray-400 text-sm animate-pulse">
          <p>↓ Scroll to continue</p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
