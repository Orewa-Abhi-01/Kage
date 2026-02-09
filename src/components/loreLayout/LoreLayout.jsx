import React, { useState } from "react";
import gsap from "gsap";
import WorldSection from "../tabs/WorldSection";
import CharactersSection from "../tabs/CharactersSection";
import TimelineSection from "../tabs/TimelineSection";
import EndingsSection from "../tabs/EndingsSection";
import StoryPage from "../tabs/StoryPage";
import CharacterRelationshipVisualizer from "../tabs/CharacterRelationshipVisualizer";
import ParticleSystem from "../common/ParticleSystem";
import TransitionLink from "../common/TransitionLink";

const TABS = [
  { id: "world", label: "World" },
  { id: "characters", label: "Characters" },
  { id: "relationships", label: "Relationships" },
  { id: "timeline", label: "Timeline" },
  { id: "endings", label: "Endings" },
  { id: "story", label: "Full Story" }
];

const LoreLayout = () => {
  const [activeTab, setActiveTab] = useState("world");
  const [isTabTransitioning, setIsTabTransitioning] = useState(false);

  const handleTabChange = (tabId) => {
    if (isTabTransitioning || activeTab === tabId) return;

    // For tab changes within the same page, use simple fade transition
    setIsTabTransitioning(true);
    const tabContent = document.querySelector('.tab-content');
    if (tabContent) {
      gsap.to(tabContent, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        onComplete: () => {
          setActiveTab(tabId);
          gsap.to(tabContent, {
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
            onComplete: () => setIsTabTransitioning(false)
          });
        }
      });
    } else {
      setActiveTab(tabId);
      setIsTabTransitioning(false);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "world": return <WorldSection />;
      case "characters": return <CharactersSection />;
      case "relationships": return <CharacterRelationshipVisualizer />;
      case "timeline": return <TimelineSection />;
      case "endings": return <EndingsSection />;
      case "story": return <StoryPage />;
      default: return <WorldSection />;
    }
  };

  return (
    <main className="w-full min-h-screen bg-black text-white relative page-content">
      {/* Subtle atmospheric particles */}
      <ParticleSystem
        particleType="ash"
        particleCount={15}
        intensity={0.3}
        speed={0.2}
        mouseInteraction={true}
        className="z-0"
      />

      <div className="max-w-6xl mx-auto px-4 pt-10 relative z-10">
        {/* Back to Home Link */}
        <div className="mb-6">
          <TransitionLink
            to="/"
            className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </TransitionLink>
        </div>

        <h1 className="text-3xl md:text-4xl font-['FontSix'] mb-4">Yorukami Lore</h1>
        <p className="text-sm md:text-base text-gray-300 mb-6">Explore the world, characters and fate of KAGE.</p>

        <div className="flex gap-3 border-b border-white/10 pb-2 mb-6 overflow-x-auto">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              disabled={isTabTransitioning}
              className={`text-sm md:text-base pb-1 border-b-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                activeTab === tab.id
                  ? "border-red-500 text-red-400"
                  : "border-transparent text-gray-400 hover:text-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 tab-content">{renderTabContent()}</div>
    </main>
  );
};

export default LoreLayout;
