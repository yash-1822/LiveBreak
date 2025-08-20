// import { useState } from "react";
// import { useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import {
//   RiArrowLeftLine,
//   RiShareForwardLine,
//   RiNotification3Line,
//   RiNotificationOffLine,
//   RiCheckboxCircleFill,
// } from "react-icons/ri";


// const CommunityInfo = () => {
//   /* ---------------- local UI state ---------------- */
//   const {communityId} = useParams();
//   const communities =
//     useSelector((s) => s.community.suggestedCommunities?.data) || [];
//   const [isFollowing, setIsFollowing] = useState(community.isFollowing);
//   const [bellOn, setBellOn]       = useState(true);
//   const [activeTab, setActiveTab] = useState("feed");

//   console.log("data from the coummintyInfo",communities)
 
//   const Tab = ({ id, label }) => (
//     <button
//       onClick={() => setActiveTab(id)}
//       className={`px-4 pb-2 font-semibold text-sm md:text-base ${
//         activeTab === id ? "text-blue-600" : "text-gray-600"
//       }`}
//     >
//       {label}
//       {activeTab === id && (
//         <div className="h-[2px] bg-blue-600 w-full mt-2 rounded-full" />
//       )}
//     </button>
//   );

//   /* ---------------- UI ---------------------------- */
//   return (
//     <div className="w-full max-w-[650px] mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
//       {/* fixed blue bar */}
//       <div className="flex items-center justify-between bg-blue-600 text-white px-3 py-2 sticky top-0 z-20">
//         <RiArrowLeftLine className="text-2xl cursor-pointer" />
//         <span className="font-semibold">{community.name}</span>
//         {/* refresh / placeholder icon  */}
//         <span className="text-xl">&#10227;</span>
//       </div>

//       {/* cover image */}
//       <div className="w-full h-40 md:h-56 bg-gray-300">
//         <img
//           src={community.cover_icon}
//           alt="cover"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* profile row */}
//       <div className="flex justify-between items-center px-4 -mt-8 md:-mt-12">
//         {/* avatar */}
//         <img
//           src={community.icon}
//           alt="avatar"
//           className="w-16 h-16 md:w-24 md:h-24 rounded-full border-4 border-white bg-white"
//         />

//         {/* right‑hand actions */}
//         <div className="flex items-center gap-2">
//           {/* bell toggle */}
//           <button
//             onClick={() => setBellOn(!bellOn)}
//             className="text-2xl text-blue-600"
//           >
//             {bellOn ? <RiNotification3Line /> : <RiNotificationOffLine />}
//           </button>

//           {/* share button */}
//           <button className="flex items-center gap-1 bg-red-600 text-white text-sm px-3 py-1 rounded-lg">
//             <RiShareForwardLine />
//             Share
//           </button>

//           {/* Follow / Following */}
//           <button
//             onClick={() => setIsFollowing(!isFollowing)}
//             className={`px-4 py-1 text-sm rounded-lg font-medium border ${
//               isFollowing
//                 ? "bg-blue-50 text-blue-600 border-blue-400"
//                 : "bg-blue-600 text-white"
//             }`}
//           >
//             {isFollowing ? "Following" : "Follow"}
//           </button>
//         </div>
//       </div>

//       {/* name + stats */}
//       <div className="flex flex-col items-center mt-2 mb-4">
//         <div className="flex items-center gap-1 font-semibold text-lg">
//           {community.name}
//           {community.isVerified && (
//             <RiCheckboxCircleFill className="text-green-500" />
//           )}
//         </div>
//         <span className="text-xs text-gray-500">
//           {community.posts.length} posts
//         </span>
//         <span className="text-xs font-semibold text-gray-600">
//           {community.members.length} followers
//         </span>
//       </div>

//       {/* tab row */}
//       <div className="flex justify-center gap-6">
//         <Tab id="feed"     label="FEED" />
//         <Tab id="about"    label="ABOUT" />
//         <Tab id="settings" label="SETTINGS" />
//       </div>

//       {/* simple content placeholder */}
//       <div className="p-4 min-h-[200px]">
//         {activeTab === "feed" && <p>Feed content...</p>}
//         {activeTab === "about" && <p>About content...</p>}
//         {activeTab === "settings" && <p>Settings content...</p>}
//       </div>
//     </div>
//   );
// }


// export default CommunityInfo









import { useEffect, useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  RiArrowLeftLine,
  RiShareForwardLine,
  RiNotification3Line,
  RiNotificationOffLine,
  RiCheckboxCircleFill,
} from "react-icons/ri";
import Feed from "./Feed";

const CommunityInfo = () => {
  /* 1️⃣  grab :communityId from the url */
  const { communityId } = useParams();
  const navigate = useNavigate()

  /* 2️⃣  read all communities from the store */
  const communities =
    useSelector((s) => s.community.suggestedCommunities?.data) || [];

  /* 3️⃣  find the one that matches the id */
  const community = useMemo(
    () => communities.find((c) => c._id === communityId),
    [communities, communityId]
  );

  /* 4️⃣  local ui state that depends on the community */
  const [isFollowing, setIsFollowing] = useState(false);
  const [bellOn, setBellOn] = useState(true);
  const [activeTab, setActiveTab] = useState("feed");

  /*  when the community finally arrives, sync follow state */
  useEffect(() => {
    if (community) setIsFollowing(community.isFollowing);
  }, [community]);

  /* 5️⃣  show a placeholder until we have the data */
  if (!community)
    return (
      <div className="w-full flex items-center justify-center py-8">
        <p className="text-gray-500">Loading community…</p>
      </div>
    );

  /* ---- little helper for the tabs ---- */
  const Tab = ({ id, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-4 pb-2 font-semibold text-sm md:text-base ${
        activeTab === id ? "text-blue-600" : "text-gray-600"
      }`}
    >
      {label}
      {activeTab === id && (
        <div className="h-[2px] bg-blue-600 w-full mt-2 rounded-full" />
      )}
    </button>
  );

  /* ---------------- UI ---------------------------- */
  return (
    <div className="w-full max-w-[650px] mx-auto bg-white rounded-lg shadow-sm">
      {/* top blue bar */}
      <div className="flex items-center justify-between bg-blue-500  text-white px-3 py-2 sticky top-7 z-40 md:top-0">
        <RiArrowLeftLine className="text-2xl cursor-pointer" onClick={() => navigate("/group")}/>
        <span className="font-semibold">{community.name}</span>
        <span className="text-xl">&#10227;</span>
      </div>

      {/* cover */}
      <div className="w-full h-40 md:h-56 bg-gray-300">
        <img
          src={community.cover_icon}
          alt="cover"
          className="w-full h-full object-fill"
        />
      </div>

      {/* avatar + actions */}
      <div className="flex justify-between items-center px-4 -mt-8 md:-mt-12">
        <img
          src={community.icon}
          alt="avatar"
          className="w-16 h-16 md:w-24 md:h-24 rounded-full border-4 border-white bg-white"
        />

        <div className="flex items-center gap-2 mt-10">
          <button
            onClick={() => setBellOn(!bellOn)}
            className="text-2xl text-blue-600"
          >
            {bellOn ? <RiNotification3Line /> : <RiNotificationOffLine />}
          </button>

          <button className="flex items-center gap-1 bg-red-600 text-white text-sm px-3 py-1 rounded-lg">
            <RiShareForwardLine />
            Share
          </button>

          <button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`px-4 py-1 text-sm rounded-lg font-medium border ${
              isFollowing
                ? "bg-blue-50 text-blue-600 border-blue-400"
                : "bg-blue-600 text-white"
            }`}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        </div>
      </div>

      {/* name + stats */}
      <div className="flex flex-col ms-5  mb-4">
         <div className="flex items-center gap-1 font-bold text-lg text-gray-700">
          {community.name}
          {community.isVerified && (
            <RiCheckboxCircleFill className="text-green-500" />
          )}
        </div> 
        <span className="text-[10px] text-gray-600 font-semibold">
          {community.posts.length} posts
        </span>
        <span className="text-[10px] text-gray-600 font-semibold">
          {community.members.length} followers
        </span>
      </div>

      {/* tab row */}
      <div className="flex justify-around">
        <Tab id="feed" label="FEED" />
        <Tab id="about" label="ABOUT" />
        <Tab id="settings" label="SETTINGS" />
      </div>

      {/* placeholder content */}
      <div className="p-2 overflow-y-auto" >
        {activeTab === "feed" && <Feed/>}
        {activeTab === "about" && <p>About content…</p>}
        {activeTab === "settings" && <p>Settings content…</p>}
      </div>
    </div>
  );
};

export default CommunityInfo;
