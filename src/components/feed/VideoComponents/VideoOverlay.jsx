// import React, { useRef, useState, useEffect } from "react";
// import { IoMdDownload } from "react-icons/io";
// import { IoMdPlayCircle } from "react-icons/io";
// import { PiPictureInPictureFill } from "react-icons/pi";

// import {
//   FaPlay,
//   FaPause,
//   FaVolumeUp,
//   FaVolumeMute,
//   FaExpand,
//   FaCompress,
// } from "react-icons/fa";
// import { MdPictureInPicture, MdMoreVert } from "react-icons/md";

// const playbackRates = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

// const VideoOverlay = ({
//   item,
//   postId,
//   playingPostId,
//   setPlayingPostId,
//   openedMenuId,
//   setOpenedMenuId,
// }) => {
//   const videoRef = useRef(null);

//   const [isMuted, setIsMuted] = useState(false);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const [volume, setVolume] = useState(1);
//   const [showVolume, setShowVolume] = useState(false);
//   const [showSpeedOptions, setShowSpeedOptions] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [lastVolume, setLastVolume] = useState(1);

//   const isThisPlaying = playingPostId === postId;
//   const isMenuOpen = openedMenuId === postId;



//   const toggleMute = () => {
//     const video = videoRef.current;
//     const newMuted = !video.muted;
//     video.muted = newMuted;
//     setIsMuted(newMuted);

//     if (newMuted) {
//       setLastVolume(volume);   // save current volume
//       setVolume(0);
//       video.volume = 0;
//     } else {
//       setVolume(lastVolume);   // restore to previous volume
//       video.volume = lastVolume;
//     }
//   };


//   const handleDownload = () => {
//   setOpenedMenuId(null);
//   const url = item.news.video_urls[0];
//   const link = document.createElement("a");
//   link.href = url;
//   link.download = "video.mp4"; // Optional: change filename as needed
//   document.body.appendChild(link);
//   link.click();
//   document.body.removeChild(link);

// };



//   useEffect(() => {
//     if (!isThisPlaying && videoRef.current) {
//       videoRef.current.pause();
//     }
//   }, [isThisPlaying]);


//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (
//         !e.target.closest(".video-controls") &&
//         !e.target.closest(".speed-menu")
//       ) {
//         setOpenedMenuId(null);
//         setShowSpeedOptions(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [setOpenedMenuId]);


//   useEffect(() => {
//     const handleTimeUpdate = () => {
//       const video = videoRef.current;
//       if (video && video.duration) {
//         const percentage = (video.currentTime / video.duration) * 100;
//         setProgress(percentage);
//       }
//     };
//     const video = videoRef.current;
//     if (video) {
//       video.addEventListener("timeupdate", handleTimeUpdate);
//     }
//     return () => {
//       if (video) video.removeEventListener("timeupdate", handleTimeUpdate);
//     };
//   }, []);

//   const togglePlay = () => {
//     const video = videoRef.current;
//     if (!isThisPlaying) {
//       setPlayingPostId(postId);
//       video.play();
//     } else {
//       video.pause();
//       setPlayingPostId(null);
//     }
//   };


//   const handleVolumeChange = (e) => {
//     const v = parseFloat(e.target.value);
//     setVolume(v);
//     videoRef.current.volume = v;
//     setIsMuted(v === 0);
//   };

//   const toggleFullscreen = () => {
//     const videoEl = videoRef.current;
//     if (!document.fullscreenElement) {
//       videoEl.requestFullscreen().then(() => setIsFullscreen(true));
//     } else {
//       document.exitFullscreen().then(() => setIsFullscreen(false));
//     }
//   };

//   const enterPictureInPicture = () => {
//     setOpenedMenuId(null);
//     videoRef.current?.requestPictureInPicture();
//   };

//   const toggleMenu = () => {
//     isMenuOpen ? setOpenedMenuId(null) : setOpenedMenuId(postId);
//     setShowSpeedOptions(false);
//   };

//   const selectPlaybackRate = (rate) => {
//     videoRef.current.playbackRate = rate;
//     setShowSpeedOptions(false);
//     setOpenedMenuId(null);
//   };

//   const formatTime = (sec) =>
//     `${Math.floor(sec / 60)}:${Math.floor(sec % 60)
//       .toString()
//       .padStart(2, "0")}`;

//   return (
//     <div className="relative px-3">
//       {/* <div className="relative rounded-xl overflow-hidden"> */}
//       <div className="relative rounded-xl overflow-hidden" onClick={(e) => {
//         const isControl = e.target.closest(".video-controls") || e.target.tagName === "BUTTON" || e.target.tagName === "INPUT";
//         if (!isControl) {
//           togglePlay();
//         }
//       }}>
//         <video
//           ref={videoRef}
//           src={item.news.video_urls[0]}
//           className="w-3/4 md:w-1/2 md:h-[400px] h-[350px] object-cover mx-auto"
//           muted={isMuted}
//           controls={false}
//         />

//         {/* OVERLAY CONTROLS with GRADIENT BG */}
//         {/* <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent text-white px-4 py-2  z-10 pb-4"> */}
//         <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.5)_55%,rgba(0,0,0,0)_100%)] text-white px-4 py-2 z-10 pb-4 pt-4">


//           {/* Playback controls */}
//           <div className="flex justify-around md:justify-between items-center -mb-3 ">
//             {/* Left side */}
//             <div className="flex items-center space-x-2">
//               <button
//                 onClick={togglePlay}
//                 className="p-2 text-sm rounded-full hover:bg-black/70 transition"
//               >
//                 {isThisPlaying ? <FaPause /> : <FaPlay />}
//               </button>
//               <span className="text-sm">
//                 {formatTime(videoRef.current?.currentTime || 0)} /{" "}
//                 {formatTime(videoRef.current?.duration || 0)}
//               </span>
//             </div>

//             {/* Right side */}
//             <div className="flex items-center space-x-2 video-controls">
//               {/* Volume */}
//               <div
//                 className="group relative flex items-center overflow-hidden transition-all duration-300"
//               >
//                 <input
//                   type="range"
//                   min="0"
//                   max="1"
//                   step="0.05"
//                   value={volume}
//                   onChange={handleVolumeChange}
//                   className="hidden sm-block volume-slider ml-2 h-1 bg-white transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100 group-hover:w-28 w-0"
//                 />
//                 <button
//                   onClick={toggleMute}
//                   className="p-2 rounded-full hover:bg-black/80 transition  text-white z-10"
//                 >
//                   {/* <FaVolumeUp /> */}
//                   {isMuted || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
//                 </button>
//               </div>



//               {/* Fullscreen */}
//               <button onClick={toggleFullscreen} className="p-2  rounded-full hover:bg-black/80 transition">
//                 {isFullscreen ? <FaCompress /> : <FaExpand />}
//               </button>

//               {/* Menu */}
//               <div className="relative z-20 video-controls">
//                 <button
//                   onClick={toggleMenu}
//                   className="p-2  text-xl rounded-full hover:bg-black/80 transition"
//                 >
//                   <MdMoreVert />
//                 </button>
//                 {isMenuOpen && (
//                   <div className="speed-menu absolute bottom-9 right-0 w-48 bg-stone-700 rounded shadow-lg text-white text-[14px] z-[100] max-h-80 overflow-y-auto">
//                     {!showSpeedOptions ? (



//                       <ul>
//                         <li 
//                         onClick={handleDownload}
//                         className="flex items-center gap-2 px-4 py-2 hover:bg-slate-600">
//                             <IoMdDownload className="text-lg" />
//                             Download

//                         </li>
//                         <li
//                           onClick={() => setShowSpeedOptions(true)}
//                           className="flex items-center gap-2 px-4 py-2 hover:bg-slate-600 cursor-pointer"
//                         >
//                           <IoMdPlayCircle className="text-lg" />
//                           Playback Speed
//                         </li>
//                         <li
//                           onClick={enterPictureInPicture}
//                           className="flex items-center gap-2 px-4 py-2 hover:bg-slate-600 cursor-pointer"
//                         >
//                           <PiPictureInPictureFill className="text-lg" />
//                           Picture-in-Picture
//                         </li>
//                       </ul>

//                     ) : (
//                       <ul className="font-semibold text-center">
//                         <li
//                           onClick={() => setShowSpeedOptions(false)}
//                           className="px-4 py-2 text-white cursor-pointer hover:bg-slate-600"
//                         >
//                           ← Back
//                         </li>
//                         {playbackRates.map((r) => (
//                           <li
//                             key={r}
//                             onClick={() => selectPlaybackRate(r)}
//                             className="px-4 py-2 hover:bg-slate-600 cursor-pointer"
//                           >
//                             {r === 1 ? "Normal" : `${r}×`}
//                           </li>
//                         ))}

//                       </ul>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Progress bar */}
//           <div className="w-full">
//             <input
//               type="range"
//               min={0}
//               max={videoRef.current?.duration || 100}
//               step="0.1"
//               value={videoRef.current?.currentTime || 0}
//               onChange={(e) => {
//                 const time = parseFloat(e.target.value);
//                 videoRef.current.currentTime = time;
//               }}
//               className="w-full h-1 cursor-pointer accent-white hide-thumb-unless-hover"
//             />

//           </div>


//         </div>
//       </div>
//     </div>
//   );
// };

// export default VideoOverlay;






// import React, { useRef, useState, useEffect } from "react";
// import { IoMdDownload } from "react-icons/io";
// import { IoMdPlayCircle } from "react-icons/io";
// import { PiPictureInPictureFill } from "react-icons/pi";

// import {
//   FaPlay,
//   FaPause,
//   FaVolumeUp,
//   FaVolumeMute,
//   FaExpand,
//   FaCompress,
// } from "react-icons/fa";
// import { MdPictureInPicture, MdMoreVert } from "react-icons/md";

// const playbackRates = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

// const VideoOverlay = ({
//   item,
//   postId,
//   playingPostId,
//   setPlayingPostId,
//   openedMenuId,
//   setOpenedMenuId,
// }) => {
//   const videoRef = useRef(null);

//   const [isMuted, setIsMuted] = useState(false);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const [volume, setVolume] = useState(1);
//   const [showVolume, setShowVolume] = useState(false);
//   const [showSpeedOptions, setShowSpeedOptions] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [lastVolume, setLastVolume] = useState(1);
//   const manuallyPausedRef = useRef(false);
//   const playingPostIdRef = useRef(playingPostId); // to read latest playingPostId


//   const isThisPlaying = playingPostId === postId;
//   const isMenuOpen = openedMenuId === postId;

//   useEffect(() => {
//   if (videoRef.current) videoRef.current.muted = isMuted;
// }, [isMuted]);

// useEffect(() => {
//   playingPostIdRef.current = playingPostId;
// }, [playingPostId]);



// useEffect(() => {
//   const video = videoRef.current;
//   if (!video) return;

//   const handleIntersection = ([entry]) => {
//     if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
//       if (!manuallyPausedRef.current) {
//         setPlayingPostId(postId);
//         if (video.paused) video.play().catch(() => {});
//       }
//     } else {
//       if (playingPostIdRef.current === postId) setPlayingPostId(null);
//       video.pause();
//       manuallyPausedRef.current = false;
//     }
//   };

//   const observer = new IntersectionObserver(handleIntersection, {
//     threshold: [0, 0.6, 1],
//   });

//   observer.observe(video);
//   return () => observer.disconnect();
// }, []); // 👈 empty array → only runs once


//   /* ──────────────────────────────
//    * PLAY / PAUSE helper (tap to toggle)
//    * ────────────────────────────── */
// const togglePlay = () => {
//   const video = videoRef.current;

//   if (playingPostIdRef.current !== postId) {
//     manuallyPausedRef.current = false;
//     setPlayingPostId(postId);
//     video.play().catch(() => {});
//   } else {
//     manuallyPausedRef.current = true;
//     setPlayingPostId(null);
//     video.pause();
//   }
// };




//   const toggleMute = () => {
//     const video = videoRef.current;
//     const newMuted = !video.muted;
//     video.muted = newMuted;
//     setIsMuted(newMuted);

//     if (newMuted) {
//       setLastVolume(volume);   // save current volume
//       setVolume(0);
//       video.volume = 0;
//     } else {
//       setVolume(lastVolume);   // restore to previous volume
//       video.volume = lastVolume;
//     }
//   };


//   const handleDownload = () => {
//   setOpenedMenuId(null);
//   const url = item.news.video_urls[0];
//   const link = document.createElement("a");
//   link.href = url;
//   link.download = "video.mp4"; // Optional: change filename as needed
//   document.body.appendChild(link);
//   link.click();
//   document.body.removeChild(link);

// };



//   useEffect(() => {
//     if (!isThisPlaying && videoRef.current) {
//       videoRef.current.pause();
//     }
//   }, [isThisPlaying]);


//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (
//         !e.target.closest(".video-controls") &&
//         !e.target.closest(".speed-menu")
//       ) {
//         setOpenedMenuId(null);
//         setShowSpeedOptions(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [setOpenedMenuId]);


//   useEffect(() => {
//     const handleTimeUpdate = () => {
//       const video = videoRef.current;
//       if (video && video.duration) {
//         const percentage = (video.currentTime / video.duration) * 100;
//         setProgress(percentage);
//       }
//     };
//     const video = videoRef.current;
//     if (video) {
//       video.addEventListener("timeupdate", handleTimeUpdate);
//     }
//     return () => {
//       if (video) video.removeEventListener("timeupdate", handleTimeUpdate);
//     };
//   }, []);




//   const handleVolumeChange = (e) => {
//     const v = parseFloat(e.target.value);
//     setVolume(v);
//     videoRef.current.volume = v;
//     setIsMuted(v === 0);
//   };

//   const toggleFullscreen = () => {
//     const videoEl = videoRef.current;
//     if (!document.fullscreenElement) {
//       videoEl.requestFullscreen().then(() => setIsFullscreen(true));
//     } else {
//       document.exitFullscreen().then(() => setIsFullscreen(false));
//     }
//   };

//   const enterPictureInPicture = () => {
//     setOpenedMenuId(null);
//     videoRef.current?.requestPictureInPicture();
//   };

//   const toggleMenu = () => {
//     isMenuOpen ? setOpenedMenuId(null) : setOpenedMenuId(postId);
//     setShowSpeedOptions(false);
//   };

//   const selectPlaybackRate = (rate) => {
//     videoRef.current.playbackRate = rate;
//     setShowSpeedOptions(false);
//     setOpenedMenuId(null);
//   };

//   const formatTime = (sec) =>
//     `${Math.floor(sec / 60)}:${Math.floor(sec % 60)
//       .toString()
//       .padStart(2, "0")}`;

//   return (
//     <div className="relative px-3">
//       {/* <div className="relative rounded-xl overflow-hidden"> */}
//       <div className="relative rounded-xl overflow-hidden" onClick={(e) => {
//         const isControl = e.target.closest(".video-controls") || e.target.tagName === "BUTTON" || e.target.tagName === "INPUT";
//         if (!isControl) {
//           togglePlay();
//         }
//       }}>
//         <video
//           ref={videoRef}
//           src={item.news.video_urls[0]}
//           className="w-3/4 md:w-1/2 md:h-[400px] h-[350px] object-cover mx-auto"
//           muted={isMuted}
//           playsInline  
//           controls={false}
//         />

//         {/* OVERLAY CONTROLS with GRADIENT BG */}
//         {/* <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent text-white px-4 py-2  z-10 pb-4"> */}
//         <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.5)_55%,rgba(0,0,0,0)_100%)] text-white px-4 py-2 z-10 pb-4 pt-4">


//           {/* Playback controls */}
//           <div className="flex justify-around md:justify-between items-center -mb-3 ">
//             {/* Left side */}
//             <div className="flex items-center space-x-2">
//               <button
//                 onClick={togglePlay}
//                 className="p-2 text-sm rounded-full hover:bg-black/70 transition"
//               >
//                 {isThisPlaying ? <FaPause /> : <FaPlay />}
//               </button>
//               <span className="text-sm">
//                 {formatTime(videoRef.current?.currentTime || 0)} /{" "}
//                 {formatTime(videoRef.current?.duration || 0)}
//               </span>
//             </div>

//             {/* Right side */}
//             <div className="flex items-center space-x-2 video-controls">
//               {/* Volume */}
//               <div
//                 className="group relative flex  gap-2 items-center overflow-hidden transition-all duration-300"
//               >
//                 <input
//                   type="range"
//                   min="0"
//                   max="1"
//                   step="0.05"
//                   value={volume}
//                   onChange={handleVolumeChange}
//                   className="hidden sm:block volume-slider ml-2 h-1 bg-white transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100 group-hover:w-28 w-0"
//                 />
//                 <button
//                   onClick={toggleMute}
//                   className="p-2 rounded-full hover:bg-black/80 transition  text-white z-10"
//                 >
//                   {/* <FaVolumeUp /> */}
//                   {isMuted || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
//                 </button>
//               </div>



//               {/* Fullscreen */}
//               <button onClick={toggleFullscreen} className="p-2  rounded-full hover:bg-black/80 transition">
//                 {isFullscreen ? <FaCompress /> : <FaExpand />}
//               </button>

//               {/* Menu */}
//               <div className="relative z-20 video-controls">
//                 <button
//                   onClick={toggleMenu}
//                   className="p-2  text-xl rounded-full hover:bg-black/80 transition"
//                 >
//                   <MdMoreVert />
//                 </button>
//                 {isMenuOpen && (
//                   <div className="speed-menu absolute bottom-9 right-0 w-48 bg-stone-700 rounded shadow-lg text-white text-[14px] z-[100] max-h-80 overflow-y-auto">
//                     {!showSpeedOptions ? (
//                       <ul>
//                         <li 
//                         onClick={handleDownload}
//                         className="flex items-center gap-2 px-4 py-2 hover:bg-slate-600">
//                             <IoMdDownload className="text-lg" />
//                             Download

//                         </li>
//                         <li
//                           onClick={() => setShowSpeedOptions(true)}
//                           className="flex items-center gap-2 px-4 py-2 hover:bg-slate-600 cursor-pointer"
//                         >
//                           <IoMdPlayCircle className="text-lg" />
//                           Playback Speed
//                         </li>
//                         <li
//                           onClick={enterPictureInPicture}
//                           className="flex items-center gap-2 px-4 py-2 hover:bg-slate-600 cursor-pointer"
//                         >
//                           <PiPictureInPictureFill className="text-lg" />
//                           Picture-in-Picture
//                         </li>
//                       </ul>

//                     ) : (
//                       <ul className="font-semibold text-center">
//                         <li
//                           onClick={() => setShowSpeedOptions(false)}
//                           className="px-4 py-2 text-white cursor-pointer hover:bg-slate-600"
//                         >
//                           ← Back
//                         </li>
//                         {playbackRates.map((r) => (
//                           <li
//                             key={r}
//                             onClick={() => selectPlaybackRate(r)}
//                             className="px-4 py-2 hover:bg-slate-600 cursor-pointer"
//                           >
//                             {r === 1 ? "Normal" : `${r}×`}
//                           </li>
//                         ))}

//                       </ul>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Progress bar */}
//           <div className="w-full">
//             <input
//               type="range"
//               min={0}
//               max={videoRef.current?.duration || 100}
//               step="0.1"
//               value={videoRef.current?.currentTime || 0}
//               onChange={(e) => {
//                 const time = parseFloat(e.target.value);
//                 videoRef.current.currentTime = time;
//               }}
//               className="w-full h-1 cursor-pointer accent-white hide-thumb-unless-hover"
//             />
//           </div>


//         </div>
//       </div>
//     </div>
//   );
// };

// export default VideoOverlay;







import React, { useRef, useState, useEffect } from "react";

import {
  FaPlay,
  FaPause,
  FaExpand,
  FaCompress,
} from "react-icons/fa";
import {  MdMoreVert } from "react-icons/md";
import ProgressBar from "../VideoComponents/ProgressBar";
import SpeedMenu from "../VideoComponents/SpeedMenu";
import VolumeControl from "../VideoComponents/VolumeControl";

const playbackRates = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

const VideoOverlay = ({
  item,
  postId,
  playingPostId,
  setPlayingPostId,
  openedMenuId,
  setOpenedMenuId,
}) => {
  const videoRef = useRef(null);

  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [volume, setVolume] = useState(1);
  const [showSpeedOptions, setShowSpeedOptions] = useState(false);
  const [lastVolume, setLastVolume] = useState(1);
  const manuallyPausedRef = useRef(false);
  const playingPostIdRef = useRef(playingPostId); 
  const [progress, setProgress] = useState(0);
  const isThisPlaying = playingPostId === postId;
  const isMenuOpen = openedMenuId === postId;

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    playingPostIdRef.current = playingPostId;
  }, [playingPostId]);



  // useEffect(() => {
  //   const video = videoRef.current;
  //   if (!video) return;

  //   const handleIntersection = ([entry]) => {
  //     if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
  //       if (!manuallyPausedRef.current) {
  //         setPlayingPostId(postId);
  //         if (video.paused) video.play().catch(() => { });
  //       }
  //     } else {
  //       if (playingPostIdRef.current === postId) setPlayingPostId(null);
  //       video.pause();
  //       manuallyPausedRef.current = false;
  //     }
  //   };

  //   const observer = new IntersectionObserver(handleIntersection, {
  //     threshold: [0, 0.6, 1],
  //   });

  //   observer.observe(video);
  //   return () => observer.disconnect();
  // }, []); 


  useEffect(() => {
  const video = videoRef.current;
  if (!video) return;

  let isFullscreen = false;

  const handleFullscreenChange = () => {
    isFullscreen = !!document.fullscreenElement;
  };

  const handleIntersection = ([entry]) => {
    if (isFullscreen) return; // Don't auto-pause/play during fullscreen

    if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
      if (!manuallyPausedRef.current) {
        setPlayingPostId(postId);
        if (video.paused) video.play().catch(() => {});
      }
    } else {
      if (playingPostIdRef.current === postId) setPlayingPostId(null);
      video.pause();
      manuallyPausedRef.current = false;
    }
  };

  const observer = new IntersectionObserver(handleIntersection, {
    threshold: [0, 0.6, 1],
  });

  observer.observe(video);
  document.addEventListener("fullscreenchange", handleFullscreenChange);

  return () => {
    observer.disconnect();
    document.removeEventListener("fullscreenchange", handleFullscreenChange);
  };
}, []);


  const togglePlay = () => {
    const video = videoRef.current;

    if (playingPostIdRef.current !== postId) {
      manuallyPausedRef.current = false;
      setPlayingPostId(postId);
      video.play().catch(() => { });
    } else {
      manuallyPausedRef.current = true;
      setPlayingPostId(null);
      video.pause();
    }
  };



  const toggleMute = () => {
    const video = videoRef.current;
    const newMuted = !video.muted;
    video.muted = newMuted;
    setIsMuted(newMuted);

    if (newMuted) {
      setLastVolume(volume);   // save current volume
      setVolume(0);
      video.volume = 0;
    } else {
      setVolume(lastVolume);   // restore to previous volume
      video.volume = lastVolume;
    }
  };


  const handleDownload = () => {
    setOpenedMenuId(null);
    const url = item.news.video_urls[0];
    const link = document.createElement("a");
    link.href = url;
    link.download = "video.mp4"; // Optional: change filename as needed
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

  };



  useEffect(() => {
    if (!isThisPlaying && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isThisPlaying]);


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".video-controls") &&
        !e.target.closest(".speed-menu")
      ) {
        setOpenedMenuId(null);
        setShowSpeedOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setOpenedMenuId]);


  useEffect(() => {
    const handleTimeUpdate = () => {
      const video = videoRef.current;
      if (video && video.duration) {
        const percentage = (video.currentTime / video.duration) * 100;
        setProgress(percentage);
      }
    };
    const video = videoRef.current;
    if (video) {
      video.addEventListener("timeupdate", handleTimeUpdate);
    }
    return () => {
      if (video) video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, []);




  const handleVolumeChange = (e) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    videoRef.current.volume = v;
    setIsMuted(v === 0);
  };

  const toggleFullscreen = () => {
    const videoEl = videoRef.current;
    if (!document.fullscreenElement) {
      videoEl.requestFullscreen().then(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };

  const enterPictureInPicture = () => {
    setOpenedMenuId(null);
    videoRef.current?.requestPictureInPicture();
  };

  const toggleMenu = () => {
    isMenuOpen ? setOpenedMenuId(null) : setOpenedMenuId(postId);
    setShowSpeedOptions(false);
  };

  const selectPlaybackRate = (rate) => {
    videoRef.current.playbackRate = rate;
    setShowSpeedOptions(false);
    setOpenedMenuId(null);
  };

  const formatTime = (sec) =>
    `${Math.floor(sec / 60)}:${Math.floor(sec % 60)
      .toString()
      .padStart(2, "0")}`;

  return (
    <div className="relative px-3">
      <div
        className="relative rounded-xl overflow-hidden"
        onClick={(e) => {
          const isControl = e.target.closest(".video-controls") ||
            ["BUTTON", "INPUT"].includes(e.target.tagName);
          if (!isControl) togglePlay();
        }}
      >
        <video
          ref={videoRef}
          src={item.news.video_urls[0]}
          className="w-3/4 md:w-1/2 md:h-[400px] h-[350px] object-cover mx-auto"
          muted={isMuted}
          playsInline
          controls={false}
        />

        {/* ────────── Overlay UI ────────── */}
        <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.5)_55%,rgba(0,0,0,0)_100%)] text-white px-4 py-2 z-10 pb-4 pt-4">
          <div className="flex justify-around md:justify-between items-center -mb-3">
            {/* play / time */}
            <div className="flex items-center space-x-2">
              <button
                onClick={togglePlay}
                className="p-2 text-sm rounded-full hover:bg-black/70 transition"
              >
                {isThisPlaying ? <FaPause /> : <FaPlay />}
              </button>
              <span className="text-sm">
                {formatTime(videoRef.current?.currentTime || 0)} /{" "}
                {formatTime(videoRef.current?.duration || 0)}
              </span>
            </div>

            {/* right‑hand controls */}
            <div className="flex items-center space-x-2 video-controls">
              <VolumeControl
                volume={volume}
                isMuted={isMuted}
                onChange={handleVolumeChange}
                onToggleMute={toggleMute}
              />

              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-full hover:bg-black/80 transition"
              >
                {isFullscreen ? <FaCompress /> : <FaExpand />}
              </button>

              {/* menu */}  
              <div className="relative z-20 video-controls">
                <button
                  onClick={() =>
                    isMenuOpen
                      ? setOpenedMenuId(null)
                      : setOpenedMenuId(postId)
                  }
                  className="p-2 text-xl rounded-full hover:bg-black/80 transition"
                >
                  <MdMoreVert />
                </button>

                <SpeedMenu
                  isOpen={isMenuOpen}
                  showSpeedOptions={showSpeedOptions}
                  setShowSpeedOptions={setShowSpeedOptions}
                  onDownload={handleDownload}
                  playbackRates={playbackRates}
                  selectPlaybackRate={selectPlaybackRate}
                  enterPictureInPicture={enterPictureInPicture}
                />
              </div>
            </div>
          </div>

          {/* progress bar */}
          <ProgressBar videoRef={videoRef} />
        </div>
      </div>
    </div>
  );
};

export default VideoOverlay;














