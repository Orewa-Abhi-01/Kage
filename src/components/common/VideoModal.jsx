import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const VideoModal = ({ isOpen, onClose, videoSrc, title, autoPlay = true }) => {
  const modalRef = useRef(null);
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Handle modal open/close animations
  useGSAP(() => {
    if (isOpen) {
      // Animate in
      gsap.set([overlayRef.current, modalRef.current], { opacity: 0 });
      gsap.set(modalRef.current, { scale: 0.8 });

      const tl = gsap.timeline();
      tl.to(overlayRef.current, { opacity: 1, duration: 0.3 })
        .to(modalRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: "back.out(1.7)"
        }, "-=0.2");
    } else {
      // Animate out
      const tl = gsap.timeline();
      tl.to(modalRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        ease: "power2.in"
      })
      .to(overlayRef.current, { opacity: 0, duration: 0.3 }, "-=0.2");
    }
  }, [isOpen]);

  // Handle video loading and playback
  useEffect(() => {
    if (isOpen && videoRef.current) {
      setIsLoading(true);
      const video = videoRef.current;

      const handleLoadedData = () => {
        setIsLoading(false);
        if (autoPlay) {
          video.play().catch(console.error);
        }
      };

      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);
      const handleEnded = () => setIsPlaying(false);

      video.addEventListener('loadeddata', handleLoadedData);
      video.addEventListener('play', handlePlay);
      video.addEventListener('pause', handlePause);
      video.addEventListener('ended', handleEnded);

      return () => {
        video.removeEventListener('loadeddata', handleLoadedData);
        video.removeEventListener('play', handlePlay);
        video.removeEventListener('pause', handlePause);
        video.removeEventListener('ended', handleEnded);
      };
    }
  }, [isOpen, videoSrc, autoPlay]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        className="relative max-w-5xl w-full mx-4 max-h-[90vh] bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {title && (
          <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-['FontSix'] text-lg md:text-xl">
                {title}
              </h3>
              <button
                onClick={handleClose}
                className="text-white/70 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Video Container */}
        <div className="relative bg-black">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-red-500/30 border-t-red-500 rounded-full animate-spin"></div>
                <p className="text-white/70 text-sm">Loading cinematic...</p>
              </div>
            </div>
          )}

          <video
            ref={videoRef}
            className="w-full h-auto max-h-[70vh] object-contain"
            src={videoSrc}
            controls={!isLoading}
            preload="metadata"
            poster="/images/kageholdingkatana.png" // Fallback poster
          >
            Your browser does not support the video tag.
          </video>

          {/* Custom Play/Pause Overlay */}
          {!isLoading && (
            <div
              className="absolute inset-0 flex items-center justify-center cursor-pointer group"
              onClick={togglePlayPause}
            >
              <div className={`transition-all duration-300 ${
                isPlaying
                  ? 'opacity-0 group-hover:opacity-100'
                  : 'opacity-100 hover:scale-110'
              }`}>
                <div className="bg-black/50 backdrop-blur-sm rounded-full p-4 border border-white/20">
                  {isPlaying ? (
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zM14 4h4v16h-4V4z"/>
                    </svg>
                  ) : (
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer with controls hint */}
        <div className="bg-black/80 p-4 border-t border-white/10">
          <div className="flex items-center justify-between text-sm text-white/70">
            <span>Click video to play/pause • ESC to close</span>
            <div className="flex gap-2">
              <button
                onClick={togglePlayPause}
                className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded transition-colors"
              >
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                onClick={handleClose}
                className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;