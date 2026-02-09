// import { useGSAP } from "@gsap/react";
// import React, { useEffect } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// gsap.registerPlugin(ScrollTrigger);

// const App = () => {
//   const heroLogoRef = React.useRef(null);
//   const katanaRef = React.useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const letters = gsap.utils.toArray(".title");
//       console.log(letters);

//       const dusts = gsap.utils.toArray(".dust");

//       gsap.set(letters, { opacity: 0.3, y: "-100%" });

//       gsap.set(dusts, { opacity: 0, scale: 0.2, y: 10 });
//       const tl = gsap.timeline({
//         delay: 0.3, // let bg video settle
//       });

//       // letters reveal
//       // tl.to(letters, {
//       //   opacity: 1,
//       //   y: 0,
//       //   ease: "bounce.out",
//       //   stagger: 0.5,
//       // });

//       letters.forEach((letter, i) => {
//         tl.to(letter, {
//           opacity: 1,
//           y: 0,
//           duration: 0.6,
//           ease: "bounce.out", // 👈 impact feel
//         });

//         // dust burst exactly when letter lands
//         tl.to(
//           dusts[i],
//           {
//             opacity: 1,
//             scale: 1,
//             y: -20,
//             duration: 0.25,
//             ease: "power2.out",
//           },
//           "<" // 👈 SAME TIME as letter landing
//         );

//         // dust fade out
//         tl.to(
//           dusts[i],
//           {
//             opacity: 0,
//             scale: 1.4,
//             duration: 0.3,
//             ease: "power2.in",
//           },
//           "<+=0.15"
//         );
//       });

//       // katana slash in
//       tl.fromTo(
//         katanaRef.current,
//         {
//           opacity: 0,
//           x: -300,
//           y: -200,
//         },
//         {
//           opacity: 1,
//           x: 0,
//           y: 0,
//           duration: 0.35,
//           ease: "power4.out",
//         },
//         "-=0.25"
//       );

//       // impact/penetrate feel
//       tl.to(letters, {
//         scale: 1.03,
//         duration: 0.12,
//         ease: "power2.out",
//       });

//       // settle back
//       tl.to(letters, {
//         scale: 1,
//         duration: 0.2,
//         ease: "power2.inOut",
//       });
//     }, heroLogoRef);

//     return () => ctx.revert();
//   });

//   useGSAP(() => {
//     gsap.set(".vdodiv", { "--clip": "100%" });
//     gsap.to(".vdodiv", {
//       "--clip": "0%",
//       duration: 0.1,
//       ease: "power1.inOut",
//       scrollTrigger: {
//         trigger: ".home",
//         start: "top top",
//         end: "bottom top",
//         scrub: true,
//         markers: true,
//         pin: true,
//       },
//     });
//   });
//   return (
//     <div theme="dark" className="main w-full">
//       <div className="home w-full h-screen relative">
//         <div className="btmtext absolute bottom-2 lg:bottom-[3%] left-[5%]  z-4">
//           <h1 className="font-['FontSix'] lg:text-3xl">
//             In a world consumed by chaos, <br />
//             a shadow awakens. <br />
//             The legend of KAGE begins.
//           </h1>
//         </div>
//         <div
//           // style={{ '--clip': '100%', clipPath: "circle(var(--clip) at 50% 50%)" }}
//           className="hiddn vdodiv w-full h-screen absolute top-0 left-0 bg-black overflow-hidden z-3"
//         >
//           <video
//             className="absolute w-full h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover perspective-800"
//             src="/videos/hero.mp4"
//             autoPlay={true}
//             muted={true}
//             loop={true}
//           ></video>
//           {/* overlay */}
//           <div className="absolute inset-0 bg-black/30"></div>
//           <div
//             ref={heroLogoRef}
//             className=" absolute top-1/2 font-['FontSix'] left-1/2 -translate-x-1/2 -translate-y-1/2 herologo  flex"
//           >
//             {/* <h1 className="font-bold  title z-3 text-[20vw]">K</h1>
//             <h1 className="font-bold  title  text-[20vw]">A</h1>
//             <h1 className="font-bold  title z-3 text-[20vw]">g</h1>
//             <h1 className="font-bold  title  text-[20vw]">E</h1> */}

//             {["K", "A", "G", "E"].map((letter, idx) => (
//               <div key={idx} className="relative dust-wrapper">
//                 <h1
//                   className={`font-bold title text-[20vw] ${
//                     idx === 0 || idx === 2 ? "z-3" : ""
//                   }`}
//                 >
//                   {letter}
//                 </h1>

//                 {/* dust */}
//                 <span className="dust"></span>
//               </div>
//             ))}
//             <img
//               ref={katanaRef}
//               src="/images/kat.png"
//               className=" object-cover bg-red-0 h-[800px]  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1"
//               alt=""
//             />
//           </div>
//         </div>
// {/* <div className="marqueecontainer w-full h-screen relative overflow-hidden">
//   <div className="heading bg-red-200 absolute top-10 left-1/2 -translate-x-1/2 w-[30%]">
//     <h1 className="font-bold font-['FontThree'] text-xl">
//       Crafting a new generation of empathetic leaders
//     </h1>
//   </div>
//   <div className="absolute top-1/2 left-1/2 -translate-x-1/2  -translate-y-1/2 w-[90%]  ">
//     <div className="row -translate-x-1/6 w-full py-5  flex items-center gap-1 ">
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic
//         </h1>
//         <div className="imgdiv size-12 rounded-full bg-yellow-500">
//           <img
//             className="w-full h-full object-cover"
//             src="/images/1.png"
//             alt=""
//           />
//         </div>
//       </div>
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic
//         </h1>
//         <div className="imgdiv size-12 rounded-full bg-yellow-500"></div>
//       </div>
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic
//         </h1>
//         <div className="imgdiv size-12 rounded-full bg-yellow-500"></div>
//       </div>
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic
//         </h1>
//         <div className="imgdiv size-12 rounded-full bg-yellow-500"></div>
//       </div>
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic || H9mM7JE[=!CFrd06
//         </h1>
//       </div>
//     </div>

//     <div className="row -translate-x-1/12 w-full py-5  flex items-center gap-1 ">
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic
//         </h1>
//         <div className="imgdiv size-12 rounded-full bg-yellow-500"></div>
//       </div>
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic
//         </h1>
//         <div className="imgdiv size-12 rounded-full bg-yellow-500"></div>
//       </div>
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic
//         </h1>
//         <div className="imgdiv size-12 rounded-full bg-yellow-500"></div>
//       </div>
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic
//         </h1>
//         <div className="imgdiv size-12 rounded-full bg-yellow-500"></div>
//       </div>
//       <div className="elem  flex items-center gap-5 whitespace-nowrap">
//         <h1 className="font-bold font-['FontTwo'] text-5xl">
//           empathetic
//         </h1>
//       </div>
//     </div>

//   </div>
// </div> */}
//       </div>

//       <div className="second w-full h-screen bg-white"></div>
//       <div className="third w-full h-screen bg-blue-400"></div>
//     </div>
//   );
// };

import React from "react";
import Hero from "./components/hero/Hero";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import LoreLayout from "./components/loreLayout/LoreLayout";
import AboutSection from "./components/sections/Section2";
import FeaturesSection from "./components/sections/FeatureSection";
import GallerySection from "./components/sections/GallerySection";
import { TransitionProvider } from "./contexts/TransitionContext";
import ScrollReveal from "./components/common/ScrollReveal";
import SectionWorld from "./components/sec2/SectionWorld";
import SectionCharacter from "./components/sec2/SectionCharacter";
import SectionCreator from "./components/sec2/SectionCreator";

function Home() {
  return (
    <div className="relatie min-h-screen w-full page-content">
      <Hero />
      <SectionWorld />
      <SectionCharacter/>
      <SectionCreator/>
      <ScrollReveal direction="up" delay={0.2}>
        <AboutSection />
      </ScrollReveal>
      <ScrollReveal direction="left" delay={0.4}>
        <FeaturesSection />
      </ScrollReveal>
      <ScrollReveal direction="right" delay={0.6}>
        <GallerySection />
      </ScrollReveal>
    </div>
  );
}

const App = () => {
  return (
    <TransitionProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lore" element={<LoreLayout />} />
        </Routes>
      </Router>
    </TransitionProvider>
  );
};

export default App;
// export default App;

// yun karreeb aao na mere tum ..... saans se saans milao na ab tum ....
// dhadkane meri tujhse ab mili hai ... jaaane y kbki kaisi dillagi hai

// in hawaoon se h puncha mainee tere baare mein
// .. un hawaooon ne bataya tum  sharmaate ho
