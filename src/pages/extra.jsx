{
  /* <div className="heading  absolute top-10 left-1/2 -translate-x-1/2 w-[35%]">
            <h1 className="font-bold font-['FontThree'] text-xl">
              Crafting a new generation of empathetic leaders
            </h1>
          </div> */
}
{
  /* <div className="absolute top-1/2 left-[40%]   w-[90%]">
            <div className="row -translate-x-1/2  -translate-y-1/2 w-full py-5  flex items-center gap-1 ">
              <div className="elem  flex items-center gap-5 whitespace-nowrap">
                <h1 className="font-bold font-['FontTwo'] text-5xl">
                  empathetic
                </h1>
                <div className="imgdiv size-12 rounded-full bg-yellow-500 overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src="/images/katana.png"
                    alt=""
                  />
                </div>
              </div>
              <div className="elem  flex items-center gap-5 whitespace-nowrap">
                <h1 className="font-bold font-['FontTwo'] text-5xl">
                  empathetic
                </h1>
                <div className="imgdiv size-12 rounded-full bg-yellow-500 overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src="/images/katana.png"
                    alt=""
                  />
                </div>
              </div>
              <div className="elem  flex items-center gap-5 whitespace-nowrap">
                <h1 className="font-bold font-['FontTwo'] text-5xl">
                  empathetic
                </h1>
              </div>
              <div className="elem  flex items-center gap-5 whitespace-nowrap">
                <h1 className="font-bold font-['FontTwo'] text-5xl">
                  empathetic
                </h1>
                <div className="imgdiv size-12 rounded-full bg-yellow-500 overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src="/images/katana.png"
                    alt=""
                  />
                </div>
              </div>
              <div className="elem  flex items-center gap-5 whitespace-nowrap">
                <h1 className="font-bold font-['FontTwo'] text-5xl">
                  empathetic
                </h1>
                <div className="imgdiv size-12 rounded-full bg-yellow-500 overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src="/images/katana.png"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div> */
}

{
  /* btm left story tagline */
}
{
  /* <div className="btmtext absolute bottom-2 lg:bottom-[3%] left-[5%] z-4">
          <h1 className="font-['FontSix'] lg:text-3xl leading-snug">
            {HERO_BOTTOM_TEXT.map((line, idx) => (
              <span key={idx}>
                {line} <br />
              </span>
            ))}
          </h1>
        </div> */
}

{
  /* <div className="marquee absolute top-1/2 left-[40%] w-[90%]">
            <div className="row -translate-x-1/2 -translate-y-1/2 w-full py-5 flex items-center gap-4 whitespace-nowrap">
              {[
                "Moonvale Falls",
                "Ash-Born Warriors",
                "Forbidden Scroll",
                "Jashin’s Curse",
                "Blood-Katana",
                "Divine Priestess",
              ].map((text, idx) => (
                <div
                  key={idx}
                  className="elem flex items-center gap-5 whitespace-nowrap"
                >
                  <h1 className="font-bold font-['FontTwo'] text-5xl text-white drop-shadow-lg">
                    {text}
                  </h1>

                  <div className="imgdiv size-12 rounded-full bg-red-600 overflow-hidden shadow-lg shadow-red-900/60">
                    <img
                      className="w-full h-full object-cover"
                      src="/images/katana.png"
                      alt="Symbol"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div> */
}

//   audio
{
  /* <audio
          ref={audioRef}
          src="/bgm/Whispers of the Blade.mp3"
          autoPlay={true}
          loop={true}
        ></audio> */
}

{
  /* <div
          className="absolute top-12 left-2 z-4 "
          style={{ transform: "rotate(90deg)" }}
        >
          <button onClick={toggleAudio}>
            {audioMute ? (
              <img src="/images/icons/volume-mute.png" className="w-8 h-8" />
            ) : (
              <img src="/images/icons/volume.png" className="w-8 h-8" />
            )}
          </button>
        </div> */
}

//btn text
{
  /* <div className="btmtext absolute bottom-2 lg:bottom-[3%] left-[5%] ">
            <h1 className="font-['FontSix'] lg:text-3xl leading-snug">
              {HERO_BOTTOM_TEXT_2.map((line, idx) => (
                <span key={idx}>
                  {line} <br />
                </span>
              ))}
            </h1>
          </div> */
}

{
  /* <div className={`btmtext absolute bottom-2 lg:bottom-[3%] right-[5%] `}>
            <h1 className="font-['FontSix'] lg:text-3xl leading-snug">
              {HERO_BOTTOM_TEXT_1.map((line, idx) => (
                <span key={idx}>
                  {line} <br />
                </span>
              ))}
            </h1>
          </div> */
}


//volume mute btn
 {/* <div
          style={{ transform: "rotate(90deg)" }}
          className="absolute top-2 right-2  z-4 "
        >
          <button onClick={toggleMute}>
            {mute ? (
              <img src="/images/icons/volume-mute.png" className="w-8 h-8" />
            ) : (
              <img src="/images/icons/volume.png" className="w-8 h-8" />
            )}
          </button>
        </div> */}








          // function toggleAudio() {
  //   const audio = audioRef.current;
  //   if (!audio) return;

  //   if (audioMute) {
  //     audio.muted = false;
  //     const playPromise = audio.play();

  //     if(playPromise !== undefined){
  //       playPromise
  //       .then(() => {
  //         // Automatic playback started!
  //         // Show play button UI.
  //         console.log("audio started playing");
          
  //       })
  //       .catch((error) => {
  //         // Auto-play was prevented
  //         // Show paused UI.
  //         console.error("audio play failed",error);
  //       });
  //     }
  //     console.log("status", audio);
  //   } else {
  //     audio.muted = true;
  //     console.log("ganna bajao");
  //   }

  //   setAudioMute(!audioMute);
  // }


   {/* <audio
          ref={audioRef}
          src="/bgm/Whispers of the Blade.mp3"
          autoPlay={true}
          loop={true}
        ></audio>

        <div
          className="absolute top-12 left-2 z-4 "
          style={{ transform: "rotate(90deg)" }}
        >
          <button onClick={toggleAudio}>
            {audioMute ? (
              <img src="/images/icons/volume-mute.png" className="w-8 h-8 text-white" />
            ) : (
              <img src="/images/icons/volume.png" className="w-8 h-8" />
            )}
          </button>
        </div> */}











        // textlogo anim 
          // const [mute, setMute] = useState(true);

  // const toggleMute = useCallback(() => {
  //   const video = videoRef.current;
  //   if (!video) {
  //     console.error("video not found");
  //     return;
  //   }

  //   if (mute) {
  //     video.muted = false;

  //     const playPromise = video.play();

  //     if (playPromise !== undefined) {
  //       playPromise
  //         .then(() => {
  //           // Automatic playback started!
  //           // Show play button UI.
  //         })
  //         .catch((error) => {
  //           // Auto-play was prevented
  //           // Show paused UI.
  //           console.error(error);
  //         });
  //     }
  //   } else {
  //     video.muted = true;
  //   }

  //   setMute(!mute);
  // }, [mute]);

  // useLayoutEffect(() => {
  //   const ctx = gsap.context(() => {
  //     const letters = gsap.utils.toArray(".title");
  //     const dusts = gsap.utils.toArray(".dust");

  //     gsap.set(letters, { opacity: 0.3, y: "-110%" });

  //     gsap.set(dusts, { opacity: 0, scale: 0.2, y: 10 });

  //     const tl = gsap.timeline({
  //       delay: 0.3, // let bg video settle
  //     });

  //     letters.forEach((letter, i) => {
  //       tl.to(letter, {
  //         opacity: 1,
  //         y: 0,
  //         ease: "bounce.out",
  //         duration: 1,
  //         delay: i * 0.02,
  //       });

  //       tl.to(
  //         dusts[i],
  //         {
  //           opacity: 1,
  //           scale: 1,
  //           y: -20,
  //           duration: 0.25,
  //           ease: "power2.out",
  //         },
  //         "<"
  //       );

  //       tl.to(
  //         dusts[i],
  //         {
  //           opacity: 0,
  //           scale: 1.4,
  //           duration: 0.3,
  //           ease: "power2.in",
  //         },
  //         "<+0.15"
  //       );
  //     });

  //     tl.fromTo(
  //       katanaRef.current,
  //       {
  //         opacity: 0,
  //         x: -300,
  //         y: -200,
  //       },
  //       {
  //         opacity: 1,
  //         x: -150,
  //         y: -20,
  //         duration: 0.35,
  //         ease: "power4.out",
  //       },
  //       "-=0.25"
  //     );

  //     tl.to(letters, {
  //       scale: 1.03,
  //       duration: 0.12,
  //       ease: "power2.out",
  //     });

  //     tl.to(letters, {
  //       scale: 1,
  //       duration: 0.12,
  //       ease: "power2.inOut",
  //     });
  //   }, heroLogoRef);

  //   return () => ctx.revert();
  // }, []);




  // --------------------------
  
      <div className="second h-screen w-full bg-linear-to-t from-black to-red-900">
        <div
          className="w-full h-screen flex justify-end items-center"
          // style={{ transform: "rotate(90deg)" }}
        >
          <img
            src="/images/kageholdingkatana.png"
            className="lg:w-1/2 lg:h-1/2  opacity-45   object-cover bg"
            alt=""
            loading="lazy"
            style={{ transform: "rotate(90deg)" }}
          />
        </div>
      </div>

      <div className="thrd h-screen w-full bg-linear-to-t from-black to-red-900 relative">
        <div className="relative ">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1 bg-amber-500">
            <img
              src="https://static.wixstatic.com/media/52610a_92afd11f87c14e54821f0422d9153fd7~mv2.png/v1/fill/w_343,h_42,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ButtonBG.png"
              alt=""
              style={{ transform: "rotate(90deg)" }}
              className="z-5 scale-130 lg:scale-200"
            />

            <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 lg:text-4xl w-full bg-amber  text-center ">
              VIEW FULL GALLERY
            </h1>
          </div>
          {/* Second image */}
          <img
            src="https://static.wixstatic.com/media/52610a_3a738db54f3446f688555da746dd0749~mv2.png/v1/fill/w_1205,h_678,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Mielle%20Clipped%20Screenshot.png"
            alt=""
            className=" w-full h-screen object-contain "
            style={{ transform: "rotate(90deg)" }}
          />
        </div>
      </div>

      {/* Mesmerizing Atmospheric Effects */}
      {/* <ParallaxBackground />
      <AtmosphericFog />
      <AtmosphericLighting />
      <MesmerizingParticles /> */}

      {/* Enhanced Particles */}
      {/* <ParticleSystem
        particleType="ash"
        particleCount={30}
        intensity={0.8}
        speed={0.5}
        mouseInteraction={true}
        className="z-10"jb
      /> */}

      {/* Immersive Audio */}
      {/* <ImmersiveAudio /> */}















      // copy of hero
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
import AtmosphericLighting from "./AtmosphericLighting";
import MesmerizingParticles from "./MesmerizingParticles";
import AtmosphericFog from "./AtmosphericFog";
import MesmerizingLogo from "./MesmerizingLogo";
import ParallaxBackground from "./ParallaxBackground";
import ImmersiveAudio from "./ImmersiveAudio";
import ScrollReveal from "../common/ScrollReveal";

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

      // addon
      const overlay = blackOverlayRef.current;
      const overlay2 = blackOverlayRef2.current;

      const video = videoRef.current;

      // // initial states
      // gsap.set(letters, { opacity: 0, y: "-180%" });
      // gsap.set(dusts, { opacity: 0, scale: 0.2, y: 10 });
      // // addon
      // gsap.set(overlay, { opacity: 1 });
      // gsap.set(overlay2, { opacity: 0 });
      // gsap.set(video, { opacity: 0, filter: "blur(6px)" });
      // gsap.set(katanaRef, { opacity: 0 });
      // overlays
      gsap.set(blackOverlayRef.current, { opacity: 1,pointerEvents:"none" });
      gsap.set(blackOverlayRef2.current, { opacity: 0,pointerEvents:"none" });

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

          // FIRST TEXT EMERGES
          // introTl.to(overlay, {
          //   opacity: 1,
          //   duration: 0,
          // });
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
          // introTl.to(blackOverlayRef2.current, {
          //   opacity: 0,
          //   duration: 1,
          //   ease: "power2.inOut",
          //   onComplete: () => videoRef.current.play(),
          // });

          // // ─────────────────────────────
          // // VIDEO IS NOW ALLOWED TO EXIST
          // // ─────────────────────────────
          // introTl.set(videoRef.current, {
          //   visibility: "visible",
          // });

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

          // introTl.fromTo(
          //   overlay.querySelector("h1"),
          //   { opacity: 0, y: 20 },
          //   {
          //     opacity: 1,
          //     y: 0,
          //     duration: 1,
          //     ease: "power2.out",
          //   }
          // );

          // // DISSOLVE FIRST TEXT INTO DARKNESS (NOT TO BLACK SCREEN)
          // introTl.to(
          //   overlay.querySelector("h1"),
          //   {
          //     opacity: 0,
          //     y: -10,
          //     duration: 0.8,
          //     ease: "power2.inOut",
          //   },
          //   "+=0.6"
          // );

          // introTl.to(
          //   overlay,
          //   {
          //     opacity: 0,
          //     duration: 0.8,
          //     ease: "power2.inOut",
          //   },
          //   "<"
          // );

          // // 2. FADE BLACK -> WORLD
          // introTl.to(overlay, {
          //   opacity: 0,
          //   duration: 1,
          //   ease: "power2.inOut",
          //   onComplete: () => {
          //    overlay2.style.opacity = "1";
          //   },
          // });

          // introTl.to({}, { duration: 1 });

          //   introTl.to(overlay2, {
          //   opacity: 0,
          //   duration: 1,
          //   ease: "power2.inOut",
          //   onComplete: () => {
          //     video.play();
          //   },
          // });

          // // SECOND TEXT COMES IN
          // introTl.set(overlay2, { opacity: 1 });

          // introTl.fromTo(
          //   overlay2.querySelector("h1"),
          //   { opacity: 0, y: 20 },
          //   {
          //     opacity: 1,
          //     y: 0,
          //     duration: 1,
          //     ease: "power2.out",
          //   }
          // );

          // // START VIDEO *BEFORE* SECOND TEXT LEAVES
          // introTl.to(
          //   video,
          //   {
          //     opacity: 1,
          //     filter: "blur(0px)",
          //     duration: 2.2,
          //     ease: "power2.out",
          //     onStart: () => video.play(),
          //   },
          //   "-=0.4"
          // );

          // // SECOND TEXT DISSOLVES INTO THE SCENE
          // introTl.to(
          //   overlay2.querySelector("h1"),
          //   {
          //     opacity: 0,
          //     y: -10,
          //     duration: 0.8,
          //     ease: "power2.inOut",
          //   },
          //   "-=1.2"
          // );

          // introTl.to(
          //   overlay2,
          //   {
          //     opacity: 0,
          //     duration: 1,
          //     ease: "power2.inOut",
          //   },
          //   "<"
          // );

          // START VIDEO *BEFORE* SECOND TEXT LEAVES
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

          // 3. VIDEO AWAKENS
          // introTl.to(
          //   video,
          //   {
          //     opacity: 1,
          //     filter: "blur(0px)",
          //     duration: 2.2,
          //     ease: "power2.out",
          //     onStart: () => {
          //       video.play();
          //     }
          //   },
          //   "-=0.4"
          // );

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
          {/* <VolumeButton mute={mute} onClick={toggleMute} /> */}

          {/* <TransitionLink to="/lore">
            <div className="btmtex absolute bottom-2 lg:bottom-[10%] left-[50%] -translate-x-1/2 z-4 cursor-pointer animate-pulse hover:scale-125 transition-all duration-300  ">
              <h3 className="uppercase font-['FontFour']  lg:text-2xl text-red-900 hover:text-white transition-colors border-2 px-4 py-2 rounded-md bg-black/50">
                StoryLore
              </h3>
            </div>
          </TransitionLink> */}

          <div
            ref={blackOverlayRef}
            className="fixed inset-0 bg-black z-9999 flex items-center justify-center"
          >
            <h1 className="font-[fontOne] text-7xl">WHISPERS of the blade</h1>
          </div>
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
