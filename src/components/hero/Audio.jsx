import React, { useRef, useState, useCallback, memo } from "react";

const Audio = memo(() => {
  const [audioMute, setAudioMute] = useState(true);
  const audioRef = useRef(null);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audioMute) {
      audio.muted = false;
      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Automatic playback started!
            // Show play button UI.
            console.log("audio started playing");
          })
          .catch((error) => {
            // Auto-play was prevented
            // Show paused UI.
            console.error("audio play failed", error);
          });
      }
      console.log("status", audio);
    } else {
      audio.muted = true;
      console.log("ganna bajao");
    }

    setAudioMute(!audioMute);
  }, [audioMute]);

  return (
    <div>
      <audio
        ref={audioRef}
        src="/bgm/Whispers of the Blade (1).mp3"
        autoPlay={true}
        loop={true}
        preload="metadata"
      ></audio>

      <div
        className="absolute top-2 right-2 z-4 "
        style={{ transform: "rotate(90deg)" }}
      >
        <button onClick={toggleAudio} aria-label="Toggle audio" className="bg-[#323f53] rounded-full p-2">
          {audioMute ? (
            <img src="/images/icons/volume-mute.png" className="w-8 h-8 text-white" alt="Muted" />
          ) : (
            <img src="/images/icons/volume.png" className="w-8 h-8" alt="Unmuted" />
          )}
        </button>
      </div>
    </div>
  );
});

export default Audio;
