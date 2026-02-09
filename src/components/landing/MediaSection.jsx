/**
 * MediaSection.jsx
 * ================
 * Dynamic gallery of cinematic footage and key art
 * 
 * Features:
 * - Masonry grid layout
 * - Video + screenshot mix
 * - Scroll-triggered reveals (fade + scale)
 * - Lightbox modal on click
 * - Staggered animation timing
 */

import React, { useState } from "react";
import ScrollReveal from "../common/ScrollReveal";
import VideoModal from "../common/VideoModal";

const MEDIA_ITEMS = [
  {
    id: 1,
    type: "video",
    thumbnail: "/images/gallery/clip1.jpg",
    videoUrl: "/videos/clip1.mp4",
    title: "Cinematic Reveal",
  },
  {
    id: 2,
    type: "image",
    src: "/images/gallery/keyart1.jpg",
    title: "Key Art - The Shadow",
  },
  {
    id: 3,
    type: "video",
    thumbnail: "/images/gallery/clip2.jpg",
    videoUrl: "/videos/clip2.mp4",
    title: "Gameplay Highlight",
  },
  {
    id: 4,
    type: "image",
    src: "/images/gallery/keyart2.jpg",
    title: "World Environment",
  },
  {
    id: 5,
    type: "video",
    thumbnail: "/images/gallery/clip3.jpg",
    videoUrl: "/videos/clip3.mp4",
    title: "Boss Battle",
  },
  {
    id: 6,
    type: "image",
    src: "/images/gallery/keyart3.jpg",
    title: "Character Illustration",
  },
];

const MediaItem = ({ item, index, onPlay }) => {
  return (
    <ScrollReveal direction="up" delay={index * 0.08} duration={0.8}>
      <div
        className="media-item group relative cursor-pointer overflow-hidden rounded-lg"
        onClick={() => item.type === "video" && onPlay(item)}
      >
        {/* IMAGE / THUMBNAIL */}
        <img
          src={item.type === "video" ? item.thumbnail : item.src}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />

        {/* PLAY BUTTON (FOR VIDEOS) */}
        {item.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-500 flex items-center justify-center transition-colors duration-300 shadow-lg">
              <svg
                className="w-8 h-8 text-white ml-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </div>
          </div>
        )}

        {/* TITLE OVERLAY */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white font-bold text-sm">{item.title}</p>
        </div>
      </div>
    </ScrollReveal>
  );
};

const MediaSection = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section className="media-section relative w-full py-24 lg:py-32 bg-black overflow-hidden">
      {/* ──────── CONTENT CONTAINER ──────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        {/* HEADING */}
        <ScrollReveal direction="up" delay={0} duration={1}>
          <h2 className="font-[fontOne] text-4xl lg:text-6xl text-center mb-4 text-red-600">
            Captured Moments
          </h2>
          <p className="text-center text-gray-400 mb-16">
            Experience the cinematic journey of KAGE.
          </p>
        </ScrollReveal>

        {/* MASONRY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 auto-rows-[250px] lg:auto-rows-[300px]">
          {MEDIA_ITEMS.map((item, i) => {
            // Create some variation in grid cell sizes
            const isLarge = i === 0 || i === 4;
            return (
              <div
                key={item.id}
                className={isLarge ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <MediaItem
                  item={item}
                  index={i}
                  onPlay={setSelectedVideo}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* VIDEO MODAL */}
      {selectedVideo && (
        <VideoModal
          videoUrl={selectedVideo.videoUrl}
          title={selectedVideo.title}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </section>
  );
};

export default MediaSection;
