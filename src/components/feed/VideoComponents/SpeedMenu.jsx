import React from "react";
import { IoMdDownload, IoMdPlayCircle } from "react-icons/io";
import { PiPictureInPictureFill } from "react-icons/pi";

const SpeedMenu = ({
  isOpen,
  showSpeedOptions,
  setShowSpeedOptions,
  onDownload,
  playbackRates,
  selectPlaybackRate,
  enterPictureInPicture,
}) => {
  if (!isOpen) return null;

  return (
    <div className="speed-menu absolute bottom-9 right-0 w-48 bg-stone-700 rounded shadow-lg text-white text-[14px] z-[100] max-h-80 overflow-y-auto">
      {!showSpeedOptions ? (
        <ul>
          <li
            onClick={onDownload}
            className="flex items-center gap-2 px-4 py-2 hover:bg-slate-600"
          >
            <IoMdDownload className="text-lg" />
            Download
          </li>
          <li
            onClick={() => setShowSpeedOptions(true)}
            className="flex items-center gap-2 px-4 py-2 hover:bg-slate-600 cursor-pointer"
          >
            <IoMdPlayCircle className="text-lg" />
            Playback Speed
          </li>
          <li
            onClick={enterPictureInPicture}
            className="flex items-center gap-2 px-4 py-2 hover:bg-slate-600 cursor-pointer"
          >
            <PiPictureInPictureFill className="text-lg" />
            Picture‑in‑Picture
          </li>
        </ul>
      ) : (
        <ul className="font-semibold text-center">
          <li
            onClick={() => setShowSpeedOptions(false)}
            className="px-4 py-2 hover:bg-slate-600 cursor-pointer"
          >
            ← Back
          </li>
          {playbackRates.map((r) => (
            <li
              key={r}
              onClick={() => selectPlaybackRate(r)}
              className="px-4 py-2 hover:bg-slate-600 cursor-pointer"
            >
              {r === 1 ? "Normal" : `${r}×`}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SpeedMenu
