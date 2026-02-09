import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

const ImmersiveAudio = () => {
  const audioRef = useRef();
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Create ambient sound effect (wind/howling)
    const createAmbientAudio = () => {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Low frequency wind-like sound
      oscillator.frequency.setValueAtTime(80, audioContext.currentTime);
      oscillator.type = 'sawtooth';

      // Volume automation for wind effect
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume * 0.1, audioContext.currentTime + 2);

      // Frequency modulation for more natural sound
      oscillator.frequency.setValueAtTime(80, audioContext.currentTime);
      oscillator.frequency.linearRampToValueAtTime(120, audioContext.currentTime + 4);
      oscillator.frequency.linearRampToValueAtTime(60, audioContext.currentTime + 8);

      oscillator.start();
      return { oscillator, gainNode, audioContext };
    };

    let ambientAudio;

    const handleUserInteraction = () => {
      if (!ambientAudio) {
        ambientAudio = createAmbientAudio();
      }
      setIsPlaying(true);
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };

    // Start audio on user interaction
    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('keydown', handleUserInteraction);

    // Volume control based on scroll
    const handleScroll = () => {
      const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      const newVolume = Math.max(0.1, Math.min(0.5, 0.3 - scrollPercent * 0.2));

      if (ambientAudio?.gainNode) {
        ambientAudio.gainNode.gain.linearRampToValueAtTime(
          newVolume,
          ambientAudio.audioContext.currentTime + 0.1
        );
      }
      setVolume(newVolume);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
      window.removeEventListener('scroll', handleScroll);

      if (ambientAudio) {
        ambientAudio.oscillator?.stop();
        ambientAudio.audioContext?.close();
      }
    };
  }, [volume]);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Audio visualization */}
      <div className="flex items-end gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`w-1 bg-red-600 transition-all duration-300 ${
              isPlaying ? 'animate-pulse' : 'opacity-30'
            }`}
            style={{
              height: isPlaying ? `${Math.random() * 20 + 10}px` : '4px',
              animationDelay: `${i * 0.1}s`
            }}
          />
        ))}
      </div>

      {/* Volume control */}
      <input
        type="range"
        min="0"
        max="1"
        step="0.1"
        value={volume}
        onChange={(e) => setVolume(parseFloat(e.target.value))}
        className="w-20 h-1 bg-red-900 rounded-lg appearance-none cursor-pointer slider"
      />

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #dc2626;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(220, 38, 38, 0.5);
        }
      `}</style>
    </div>
  );
};

export default ImmersiveAudio;