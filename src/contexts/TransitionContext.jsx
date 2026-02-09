import React, { createContext, useState, useRef } from 'react';
import gsap from 'gsap';

const TransitionContext = createContext();

export const TransitionProvider = ({ children }) => {
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [currentPath, setCurrentPath] = useState('/');
    const transitionRef = useRef();

    const transitionTypes = {
        fade: { duration: 0.8, ease: "power2.inOut" },
        slide: { duration: 1.2, ease: "power4.inOut" },
        zoom: { duration: 0.6, ease: "back.out(1.7)" },
        wipe: { duration: 0.4, ease: "power1.inOut" }
    };

    const getTransitionType = (fromPath, toPath) => {
        // Home → Lore: Dramatic zoom transition
        if (fromPath === '/' && toPath === '/lore') {
            return 'zoom';
        }
        // Lore → Home: Wipe transition with particles
        if (fromPath === '/lore' && toPath === '/') {
            return 'wipe';
        }
        // Lore tabs: Smooth slide transitions
        if (fromPath === '/lore' && toPath === '/lore') {
            return 'slide';
        }
        // Default transition
        return 'fade';
    };

    const playTransition = (fromPath, toPath, onComplete = () => {}) => {
        if (isTransitioning) return;

        setIsTransitioning(true);
        const type = getTransitionType(fromPath, toPath);

        const tl = gsap.timeline({
            onComplete: () => {
                setIsTransitioning(false);
                setCurrentPath(toPath);
                onComplete();
            }
        });

        // Different animations based on transition type
        switch(type) {
            case 'zoom':
                // Dramatic zoom for Home → Lore
                tl.to(".page-content", {
                    scale: 0.8,
                    opacity: 0,
                    duration: transitionTypes.zoom.duration,
                    ease: transitionTypes.zoom.ease
                });
                break;

            case 'wipe':
                // Wipe transition with particles for Lore → Home
                tl.to(transitionRef.current, {
                    scaleX: 1,
                    duration: transitionTypes.wipe.duration,
                    ease: transitionTypes.wipe.ease,
                    transformOrigin: "left center"
                });
                tl.to(".page-content", {
                    opacity: 0,
                    duration: 0.2
                }, "-=0.2");
                break;

            case 'slide':
                // Smooth slide for lore tabs
                tl.to(".page-content", {
                    x: -50,
                    opacity: 0,
                    duration: transitionTypes.slide.duration / 2,
                    ease: transitionTypes.slide.ease
                });
                break;

            default:
                // Default fade transition
                tl.to(".page-content", {
                    opacity: 0,
                    scale: 0.95,
                    duration: transitionTypes.fade.duration / 2,
                    ease: transitionTypes.fade.ease
                });
        }

        // Note: No "next-page" animation needed in SPA - React Router handles page mounting
    };

    const value = {
        isTransitioning,
        currentPath,
        playTransition,
        transitionTypes
    };

    return (
        <TransitionContext.Provider value={value}>
            {/* Wipe transition overlay */}
            <div
                ref={transitionRef}
                className="fixed inset-0  z-50 pointer-events-none origin-left scale-x-0 transition-overlay"
            />
            {children}
        </TransitionContext.Provider>
    );
};

export { TransitionContext };