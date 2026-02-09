/**
 * CTASection.jsx
 * ==============
 * Call-to-action: Wishlist, Newsletter, Social
 * 
 * Features:
 * - Heavy emphasis section (full-bleed dark)
 * - Wishlist button with glow effect
 * - Platform icons (Steam, PlayStation, Switch)
 * - Optional newsletter signup
 * - Social links
 */

import React, { useState } from "react";
import ScrollReveal from "../common/ScrollReveal";

const CTASection = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="cta-section relative w-full py-32 lg:py-48 bg-gradient-to-b from-black via-red-950/20 to-black overflow-hidden">
      {/* ──────── BACKGROUND GLOW ──────── */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600 rounded-full blur-3xl" />
      </div>

      {/* ──────── CONTENT CONTAINER ──────── */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 lg:px-8 text-center">
        {/* HEADING */}
        <ScrollReveal direction="up" delay={0} duration={1}>
          <h2 className="font-[fontOne] text-5xl lg:text-7xl mb-6 text-white">
            Coming Soon
          </h2>
          <p className="text-gray-300 text-lg mb-12">
            The legend of KAGE will soon be unleashed upon the world.
          </p>
        </ScrollReveal>

        {/* WISHLIST BUTTON */}
        <ScrollReveal direction="up" delay={0.2} duration={0.8}>
          <a
            href="https://store.steampowered.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mb-8 group"
          >
            <button
              className="px-12 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-red-600/50 group-hover:scale-105"
            >
              🔖 Wishlist on Steam
            </button>
          </a>
        </ScrollReveal>

        {/* PLATFORM ICONS */}
        <ScrollReveal direction="up" delay={0.35} duration={0.8}>
          <div className="flex justify-center gap-6 mb-16">
            <div className="w-12 h-12 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors duration-300 cursor-pointer" title="Steam">
              <span className="text-xl">🖥️</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors duration-300 cursor-pointer" title="PlayStation">
              <span className="text-xl">🎮</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors duration-300 cursor-pointer" title="Nintendo Switch">
              <span className="text-xl">🕹️</span>
            </div>
          </div>
        </ScrollReveal>

        {/* NEWSLETTER SIGNUP */}
        <ScrollReveal direction="up" delay={0.5} duration={0.8}>
          <div className="max-w-md mx-auto mb-12">
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-red-600 focus:outline-none transition-colors duration-300"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="text-green-400 text-sm mt-2">
                ✓ Thanks for subscribing!
              </p>
            )}
          </div>
        </ScrollReveal>

        {/* SOCIAL LINKS */}
        <ScrollReveal direction="up" delay={0.65} duration={0.8}>
          <div className="flex justify-center gap-6 text-gray-400">
            <a href="#" className="hover:text-red-600 transition-colors">
              Twitter
            </a>
            <span>•</span>
            <a href="#" className="hover:text-red-600 transition-colors">
              Discord
            </a>
            <span>•</span>
            <a href="#" className="hover:text-red-600 transition-colors">
              YouTube
            </a>
            <span>•</span>
            <a href="#" className="hover:text-red-600 transition-colors">
              TikTok
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTASection;
