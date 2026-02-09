import React, { memo } from "react";

const VolumeButton = memo(({ mute, onClick }) => {
  return (
    <div
      style={{ transform: "rotate(90deg)" }}
      className="absolute top-2 right-2  z-4 "
    >
      <button onClick={onClick} aria-label="Toggle video mute">
        {mute ? (
          <img src="/images/icons/volume-mute.png" className="w-8 h-8" alt="Video muted" />
        ) : (
          <img src="/images/icons/volume.png" className="w-8 h-8" alt="Video unmuted" />
        )}
      </button>
    </div>
  );
});

export default VolumeButton;
