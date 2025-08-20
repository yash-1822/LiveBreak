import React from "react";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

const VolumeControl = ({
  volume,
  isMuted,
  onChange,
  onToggleMute,
}) => {
  return (
    <div className="group relative flex gap-2 items-center overflow-hidden">
      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={volume}
        onChange={onChange}
        className="hidden sm:block volume-slider ml-2 h-1 bg-white transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100 group-hover:w-28 w-0"
      />
      <button
        onClick={onToggleMute}
        className="p-2 rounded-full hover:bg-black/80 transition text-white z-10"
      >
        {isMuted || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
      </button>
    </div>
  );
}

export default VolumeControl
