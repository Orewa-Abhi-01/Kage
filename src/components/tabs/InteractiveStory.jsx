// import React, { useState, useEffect, useRef } from "react";
// import { STORY_CHAPTERS } from "../../data/storyData";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import VideoModal from "../common/VideoModal";
// import ParticleSystem from "../common/ParticleSystem";

// gsap.registerPlugin(ScrollTrigger);

// const InteractiveStory = () => {
//   const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
//   const [isTransitioning, setIsTransitioning] = useState(false);
//   const [displayedText, setDisplayedText] = useState("");
//   const [isTyping, setIsTyping] = useState(false);
//   const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
//   const [currentVideo, setCurrentVideo] = useState(null);

//   // Get particle type based on current chapter theme
//   const getParticleTypeForChapter = (chapterIndex) => {
//     const particleThemes = {
//       0: "snow",    // Chapter 1: Peaceful Moonvale
//       1: "energy",  // Chapter 2: Romance and tension
//       2: "ash",     // Chapter 3: Forbidden knowledge, corruption
//       3: "sparks",  // Chapter 4: Destruction and chaos
//       4: "blood",   // Chapter 5: Priestess falls
//       5: "ash",     // Chapter 6: Jashin emerges
//       6: "energy",  // Chapter 7: Kage's awakening
//       7: "sparks",  // Chapter 8: War and battle
//       8: "blood",   // Chapter 9: Betrayer confrontation
//       9: "energy",  // Chapter 10: Final ritual
//       10: "energy"  // Chapter 11: Three paths of fate
//     };
//     return particleThemes[chapterIndex] || "energy";
//   };

//   const currentParticleType = getParticleTypeForChapter(currentChapterIndex);

//   const currentChapter = STORY_CHAPTERS[currentChapterIndex];
//   const progress = ((currentChapterIndex + 1) / STORY_CHAPTERS.length) * 100;

//   // Refs for animations
//   const storyRef = useRef(null);
//   const textRef = useRef(null);
//   const progressRef = useRef(null);
//   const chapterTitleRef = useRef(null);
//   const navigationRef = useRef(null);

//   // Typewriter effect
//   useEffect(() => {
//     if (!currentChapter) return;

//     setIsTyping(true);
//     setDisplayedText("");

//     const text = currentChapter.text;
//     let currentIndex = 0;
//     const typingSpeed = 30; // milliseconds per character

//     const typeWriter = () => {
//       if (currentIndex < text.length) {
//         setDisplayedText(text.slice(0, currentIndex + 1));
//         currentIndex++;
//         setTimeout(typeWriter, typingSpeed);
//       } else {
//         setIsTyping(false);
//       }
//     };

//     // Small delay before starting
//     setTimeout(typeWriter, 500);
//   }, [currentChapter]);

//   // GSAP animations
//   useGSAP(() => {
//     if (!storyRef.current) return;

//     // Animate chapter title
//     gsap.fromTo(chapterTitleRef.current,
//       { opacity: 0, y: 30 },
//       { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
//     );

//     // Animate progress bar
//     gsap.fromTo(progressRef.current,
//       { scaleX: 0 },
//       { scaleX: progress / 100, duration: 1, ease: "power2.out", delay: 0.3 }
//     );

//     // Animate navigation
//     gsap.fromTo(navigationRef.current,
//       { opacity: 0, y: 20 },
//       { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.5 }
//     );

//     // Scroll-triggered animations
//     ScrollTrigger.create({
//       trigger: storyRef.current,
//       start: "top 80%",
//       end: "bottom 20%",
//       onEnter: () => {
//         gsap.to(textRef.current, {
//           opacity: 1,
//           y: 0,
//           duration: 1,
//           ease: "power2.out"
//         });
//       },
//       onLeave: () => {
//         gsap.to(textRef.current, {
//           opacity: 0.7,
//           y: -10,
//           duration: 0.5,
//           ease: "power2.in"
//         });
//       },
//       onEnterBack: () => {
//         gsap.to(textRef.current, {
//           opacity: 1,
//           y: 0,
//           duration: 0.5,
//           ease: "power2.out"
//         });
//       }
//     });

//   }, [currentChapterIndex, progress]);

//   // Chapter navigation
//   const navigateToChapter = (direction) => {
//     if (isTransitioning || isTyping) return;

//     setIsTransitioning(true);

//     const newIndex = direction === 'next'
//       ? Math.min(currentChapterIndex + 1, STORY_CHAPTERS.length - 1)
//       : Math.max(currentChapterIndex - 1, 0);

//     if (newIndex !== currentChapterIndex) {
//       // Exit animation
//       gsap.to([chapterTitleRef.current, textRef.current, navigationRef.current], {
//         opacity: 0,
//         y: -20,
//         duration: 0.3,
//         ease: "power2.in",
//         onComplete: () => {
//           setCurrentChapterIndex(newIndex);
//           setIsTransitioning(false);
//         }
//       });
//     } else {
//       setIsTransitioning(false);
//     }
//   };

//   // Video modal handlers
//   const openVideoModal = (videoSrc, videoTitle) => {
//     setCurrentVideo({ src: videoSrc, title: videoTitle });
//     setIsVideoModalOpen(true);
//   };

//   const closeVideoModal = () => {
//     setIsVideoModalOpen(false);
//     setCurrentVideo(null);
//   };

//   // Check for video triggers in text
//   useEffect(() => {
//     if (currentChapter?.hasVideoTrigger && displayedText.includes("video")) {
//       // Auto-trigger video after a delay when certain text appears
//       const timer = setTimeout(() => {
//         if (currentChapter.video) {
//           openVideoModal(currentChapter.video, currentChapter.title);
//         }
//       }, 2000);
//       return () => clearTimeout(timer);
//     }
//   }, [displayedText, currentChapter]);

//   return (
//     <main ref={storyRef} className="min-h-screen bg-black text-white relative overflow-hidden">
//       {/* Background gradient */}
//       <div className="absolute inset-0 bg-linear-to-b from-black via-red-900/20 to-black"></div>

//       {/* Atmospheric Particles */}
//       <ParticleSystem
//         particleType={currentParticleType}
//         particleCount={25}
//         intensity={0.6}
//         speed={0.3}
//         mouseInteraction={true}
//         className="z-5"
//       />

//       {/* Video Modal */}
//       {currentVideo && (
//         <VideoModal
//           isOpen={isVideoModalOpen}
//           onClose={closeVideoModal}
//           videoSrc={currentVideo.src}
//           title={currentVideo.title}
//         />
//       )}

//       <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
//         {/* Progress indicator */}
//         <div className="mb-8">
//           <div className="flex justify-between items-center mb-2">
//             <span className="text-sm text-gray-400">Story Progress</span>
//             <span className="text-sm text-gray-400">{currentChapterIndex + 1} / {STORY_CHAPTERS.length}</span>
//           </div>
//           <div className="w-full bg-gray-800 rounded-full h-2">
//             <div
//               ref={progressRef}
//               className="bg-red-500 h-2 rounded-full transition-all duration-1000 ease-out"
//               style={{ transformOrigin: 'left' }}
//             ></div>
//           </div>
//         </div>

//         {/* Chapter title */}
//         <div ref={chapterTitleRef} className="mb-8">
//           <h1 className="text-4xl md:text-5xl font-['FontSix'] text-red-400 mb-2">
//             {currentChapter?.title}
//           </h1>
//           <div className="w-24 h-1 bg-red-500 rounded-full"></div>
//         </div>

//         {/* Story text */}
//         <div ref={textRef} className="mb-12">
//           <div className="text-lg md:text-xl leading-relaxed text-gray-200 font-light">
//             {displayedText}
//             {isTyping && (
//               <span className="inline-block w-2 h-6 bg-red-400 ml-1 animate-pulse"></span>
//             )}
//           </div>
//         </div>

//         {/* Navigation */}
//         <div ref={navigationRef} className="flex justify-between items-center">
//           <button
//             onClick={() => navigateToChapter('prev')}
//             disabled={currentChapterIndex === 0 || isTransitioning || isTyping}
//             className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
//               currentChapterIndex === 0 || isTransitioning || isTyping
//                 ? "bg-gray-700 text-gray-500 cursor-not-allowed"
//                 : "bg-red-600 hover:bg-red-700 text-white hover:scale-105"
//             }`}
//           >
//             ← Previous Chapter
//           </button>

//           <div className="flex gap-4">
//             {/* Chapter selector */}
//             <div className="flex gap-2">
//               {STORY_CHAPTERS.map((ch, index) => (
//                 <button
//                   key={ch.id}
//                   onClick={() => {
//                     if (!isTransitioning && !isTyping) {
//                       setCurrentChapterIndex(index);
//                     }
//                   }}
//                   className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                     index === currentChapterIndex
//                       ? "bg-red-500 scale-125"
//                       : index < currentChapterIndex
//                       ? "bg-red-800 hover:bg-red-700"
//                       : "bg-gray-600 hover:bg-gray-500"
//                   }`}
//                   disabled={isTransitioning || isTyping}
//                 />
//               ))}
//             </div>
//           </div>

//           <button
//             onClick={() => navigateToChapter('next')}
//             disabled={currentChapterIndex === STORY_CHAPTERS.length - 1 || isTransitioning || isTyping}
//             className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
//               currentChapterIndex === STORY_CHAPTERS.length - 1 || isTransitioning || isTyping
//                 ? "bg-gray-700 text-gray-500 cursor-not-allowed"
//                 : "bg-red-600 hover:bg-red-700 text-white hover:scale-105"
//             }`}
//           >
//             Next Chapter →
//           </button>
//         </div>

//         {/* Chapter info */}
//         <div className="mt-8 text-center text-sm text-gray-400">
//           {currentChapterIndex + 1} of {STORY_CHAPTERS.length} chapters
//         </div>
//       </div>
//     </main>
//   );
// };

// export default InteractiveStory;



import React, { useState, useEffect, useRef } from "react";
import { STORY_CHAPTERS } from "../../data/storyData";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import VideoModal from "../common/VideoModal";

gsap.registerPlugin(ScrollTrigger);

const InteractiveStory = () => {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);


    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(null);

  const textRef = useRef(null);
  const containerRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const parallaxRef = useRef(null);
  const floatingElementsRef = useRef(null);
  const storySectionRef = useRef(null);

  const currentChapter = STORY_CHAPTERS[currentChapterIndex];
  const progress = ((currentChapterIndex + 1) / STORY_CHAPTERS.length) * 100;

  // Typewriter effect
  useEffect(() => {
    if (!currentChapter) return;

    setIsTyping(true);
    setDisplayedText("");

    const fullText = currentChapter.text;
    let currentIndex = 0;

    const typeText = () => {
      if (currentIndex < fullText.length) {
        setDisplayedText(prev => prev + fullText[currentIndex]);
        currentIndex++;
        typingTimeoutRef.current = setTimeout(typeText, 30); // Adjust speed here
      } else {
        setIsTyping(false);
      }
    };

    // Small delay before starting to type
    setTimeout(typeText, 500);

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [currentChapter]);

  // GSAP animations for chapter transitions
  useGSAP(() => {
    if (isTransitioning) {
      const tl = gsap.timeline();

      tl.to(containerRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: "power2.inOut"
      })
      .call(() => setIsTransitioning(false))
      .to(containerRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
      });
    }
  }, [isTransitioning]);

  const navigateToChapter = (direction) => {
    if (isTransitioning || isTyping) return;

    const newIndex = direction === 'next'
      ? Math.min(currentChapterIndex + 1, STORY_CHAPTERS.length - 1)
      : Math.max(currentChapterIndex - 1, 0);

    if (newIndex !== currentChapterIndex) {
      setIsTransitioning(true);
      setTimeout(() => setCurrentChapterIndex(newIndex), 150);
    }
  };

  const jumpToChapter = (index) => {
    if (isTransitioning || isTyping || index === currentChapterIndex) return;

    setIsTransitioning(true);
    setTimeout(() => setCurrentChapterIndex(index), 150);
  };

  const skipTyping = () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    setDisplayedText(currentChapter.text);
    setIsTyping(false);
  };


  const openVideoModal = (videoSrc, title) => {
    setCurrentVideo({ src: videoSrc, title });
    setIsVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setIsVideoModalOpen(false);
    setCurrentVideo(null);
  };

  // Scroll-triggered cinematic effects
  useGSAP(() => {
    // Parallax background effect
    gsap.to(parallaxRef.current, {
      yPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: storySectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Floating elements parallax
    gsap.to(".floating-element", {
      y: (i) => Math.sin(i * 0.5) * 100,
      rotation: (i) => i * 10,
      ease: "none",
      scrollTrigger: {
        trigger: storySectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Story content reveal on scroll
    gsap.fromTo(".story-reveal",
      {
        opacity: 0,
        y: 100,
        scale: 0.8
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".story-reveal",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Chapter title cinematic entrance
    gsap.fromTo(".chapter-title",
      {
        opacity: 0,
        x: -100,
        rotationY: -90
      },
      {
        opacity: 1,
        x: 0,
        rotationY: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".chapter-title",
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Progress bar animation
    gsap.fromTo(".progress-fill",
      { width: "0%" },
      {
        width: `${progress}%`,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".progress-bar",
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Ambient particles movement
    gsap.to(".ambient-particle", {
      x: "random(-100, 100)",
      y: "random(-100, 100)",
      rotation: "random(-180, 180)",
      duration: "random(3, 8)",
      ease: "none",
      repeat: -1,
      yoyo: true,
      scrollTrigger: {
        trigger: storySectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

  }, [progress]);

  return (
    <main className="w-full min-h-screen bg-black text-white relative overflow-hidden">
      {/* Parallax Background Layer */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-red-900/20 to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,69,19,0.15)_0%,transparent_80%)]"></div>
      </div>

      {/* Floating Elements Layer */}
      <div
        ref={floatingElementsRef}
        className="absolute inset-0 pointer-events-none z-5"
      >
        {/* Floating geometric shapes */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="floating-element absolute opacity-20"
            style={{
              left: `${10 + (i * 12)}%`,
              top: `${20 + (i * 8)}%`,
            }}
          >
            <div className={`w-${4 + (i % 3) * 2} h-${4 + (i % 3) * 2} bg-red-500/30 rounded-full`}></div>
          </div>
        ))}

        {/* Ambient particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="ambient-particle absolute w-1 h-1 bg-red-400/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 lg:flex gap-8 min-h-screen">
        {/* Sidebar Navigation */}
        <aside className="hidden lg:block w-80 sticky top-8 h-max">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-['FontSix'] mb-6 text-gray-200">
              Story Chapters
            </h2>

            {/* Progress Bar */}
            <div className="progress-bar mb-6">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Progress</span>
                <span>{currentChapterIndex + 1} / {STORY_CHAPTERS.length}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="progress-fill bg-red-500 h-2 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Chapter List */}
            <ul className="space-y-2 max-h-96 overflow-y-auto">
              {STORY_CHAPTERS.map((ch, index) => (
                <li key={ch.id}>
                  <button
                    onClick={() => jumpToChapter(index)}
                    disabled={isTransitioning || isTyping}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                      index === currentChapterIndex
                        ? "bg-red-500/20 border border-red-500/50 text-red-400"
                        : index < currentChapterIndex
                        ? "bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20"
                        : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10 hover:text-gray-200"
                    } ${isTransitioning || isTyping ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                  >
                    <div className="text-xs uppercase tracking-wider opacity-70 mb-1">
                      {ch.label}
                    </div>
                    <div className="text-sm font-medium truncate">
                      {ch.title}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Story Content */}
        <section
          ref={storySectionRef}
          className="flex-1 flex flex-col justify-center min-h-screen"
        >
          <div
            ref={containerRef}
            className="story-reveal bg-white/5 border border-white/10 rounded-xl p-6 md:p-8 backdrop-blur-sm max-w-4xl mx-auto"
          >
            {/* Chapter Header */}
            <header className="mb-8 text-center">
              <div className="inline-block bg-red-500/20 border border-red-500/30 rounded-full px-4 py-2 mb-4">
                <span className="text-red-400 font-medium text-sm uppercase tracking-wider">
                  {currentChapter.label}
                </span>
              </div>
              <h1 className="chapter-title text-2xl md:text-4xl font-['FontSix'] text-white mb-4">
                {currentChapter.title}
              </h1>
              <div className="w-24 h-px bg-red-500/50 mx-auto"></div>
            </header>

            {/* Story Text */}
            <div className="relative">
              <p
                ref={textRef}
                className="whitespace-pre-line text-base md:text-lg text-gray-200 leading-relaxed font-light"
                style={{ minHeight: '200px' }}
              >
                {displayedText}
                {isTyping && (
                  <span className="animate-pulse text-red-400">|</span>
                )}
              </p>


                 {/* Video Trigger Button */}
              {currentChapter.hasVideoTrigger && !isTyping && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => openVideoModal(currentChapter.video, currentChapter.title)}
                    className="group relative px-6 py-3 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 hover:border-red-500/50 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-red-400 group-hover:text-red-300 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                      <span className="text-red-400 group-hover:text-red-300 font-medium">
                        Watch Cinematic Scene
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/10 to-red-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </button>
                </div>
              )}

              {/* Skip Typing Button */}
              {isTyping && (
                <button
                  onClick={skipTyping}
                  className="absolute -top-2.5 right-0 text-xs text-gray-400 hover:text-gray-200 transition-colors"
                >
                  Skip ▶
                </button>
              )}
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/10">
              <button
                onClick={() => navigateToChapter('prev')}
                disabled={currentChapterIndex === 0 || isTransitioning || isTyping}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-200 ${
                  currentChapterIndex === 0 || isTransitioning || isTyping
                    ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40'
                }`}
              >
                <span className="text-lg">←</span>
                <span>Previous</span>
              </button>

              <div className="text-sm text-gray-400">
                {currentChapterIndex + 1} of {STORY_CHAPTERS.length}
              </div>

              <button
                onClick={() => navigateToChapter('next')}
                disabled={currentChapterIndex === STORY_CHAPTERS.length - 1 || isTransitioning || isTyping}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-200 ${
                  currentChapterIndex === STORY_CHAPTERS.length - 1 || isTransitioning || isTyping
                    ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                    : 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 hover:border-red-500/50'
                }`}
              >
                <span>Next</span>
                <span className="text-lg">→</span>
              </button>
            </div>
          </div>

          {/* Mobile Navigation Hint */}
          <div className="lg:hidden text-center mt-8">
            <p className="text-sm text-gray-400">
              Use the chapter list above to navigate
            </p>
          </div>
        </section>
      </div>

      {/* Ambient Background Video (if available) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-black/80"></div>
        {/* You can add a subtle background video here if desired */}
      </div>


      {/* Video Modal */}
      {currentVideo && (
        <VideoModal
          isOpen={isVideoModalOpen}
          onClose={closeVideoModal}
          videoSrc={currentVideo.src}
          title={currentVideo.title}
        />
      )} 
    </main>
  );
};

export default InteractiveStory;