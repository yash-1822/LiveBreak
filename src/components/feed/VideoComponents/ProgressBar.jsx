import React from "react";

const ProgressBar = ({ videoRef }) => {
  return (
    <input
      type="range"
      min={0}
      max={videoRef.current?.duration || 100}
      step="0.1"
      value={videoRef.current?.currentTime || 0}
      onChange={(e) => {
        const t = parseFloat(e.target.value);
        if (videoRef.current) videoRef.current.currentTime = t;
      }}
      className="w-full h-1 cursor-pointer accent-white hide-thumb-unless-hover"
    />
  );
}

export default ProgressBar
