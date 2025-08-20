// "use client"

// import { useState } from "react"
// import { setModelOpen } from "../../store/feedSlice";
// import { useDispatch,useSelector } from "react-redux";

// const Trending = () => {
//   const [activeTab, setActiveTab] = useState("foryou")
//     const dispatch = useDispatch();
//     const showMenu = useSelector((state) => state.feed.modelOpen);

//     console.log("data from trending",showMenu)

//   const trendingTopics = [
//     {
//       title: "Khloé in Wonder Land",
//       category: "LIVE",
//       image: "https://meebuddy.com/assets/img/meebuddy/slider/2.png",
//     },
//     { title: "#ArrestKhusbuPandey", category: "Trending in India", posts: "5,894" },
//     { title: "Suhaag Raat", category: "Trending in India", posts: "3,003" },
//     { title: "Afghanistan", category: "Politics · Trending", posts: "69.1K" },
//     { title: "#Chhaava 🐎", category: "Entertainment · Trending", posts: "46.9K" },
//   ]

//   const whoToFollow = [
//     {
//       name: "John Doe",
//       handle: "@johndoe",
//       avatar: "https://meebuddy.com/assets/img/meebuddy/slider/2.png",
//     },
//     {
//       name: "Jane Smith",
//       handle: "@janesmith",
//       avatar: "https://meebuddy.com/assets/img/meebuddy/slider/2.png",
//     },
//     {
//       name: "Tech News",
//       handle: "@technews",
//       avatar: "https://meebuddy.com/assets/img/meebuddy/slider/2.png",
//     },
//   ]

//   return (
//     <aside className="hidden md:block  w-full h-full overflow-y-auto p-4 bg-white dark:bg-black border-l border-gray-300 dark:border-gray-700">
//       {/* Search Bar */}
//       {!showMenu &&
//       <div className="relative mb-6">
//         <input
//           type="text"
//           placeholder="Search"
//           disabled={showMenu}
//           className="w-full p-2 pl-12 bg-gray-100 dark:bg-gray-800 rounded-full border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <svg
//           className="absolute left-4 top-3.5 w-5 h-5 text-gray-500 dark:text-gray-400"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//           viewBox="0 0 24 24"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             d="M21 21l-4.35-4.35m0 0a7.5 7.5 0 1 0-10.61 0 7.5 7.5 0 0 0 10.61 0z"
//           ></path>
//         </svg>
//       </div>
// }

//       {/* Get Verified Section */}
//       <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-4 mb-6">
//         <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Get Verified</h2>
//         <p className="text-gray-700 dark:text-gray-300 mb-3">Subscribe to unlock new features.</p>
//         <button className="bg-black dark:bg-white text-white dark:text-black font-bold py-2 px-4 rounded-full hover:bg-opacity-80 transition duration-200">
//           Get Verified
//         </button>
//       </div>

//       {/* What's Happening Section */}
//       <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-4 mb-6">
//         <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">What's happening</h2>

//         {/* Tabs */}
//         <div className="flex mb-4 border-b border-gray-300 dark:border-gray-700">
//           <button
//             className={`flex-1 py-2 text-center font-medium ${
//               activeTab === "foryou"
//                 ? "text-blue-500 border-b-2 border-blue-500"
//                 : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
//             }`}
//             onClick={() => setActiveTab("foryou")}
//           >
//             For you
//           </button>
//           <button
//             className={`flex-1 py-2 text-center font-medium ${
//               activeTab === "trending"
//                 ? "text-blue-500 border-b-2 border-blue-500"
//                 : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
//             }`}
//             onClick={() => setActiveTab("trending")}
//           >
//             Trending
//           </button>
//         </div>

//         {/* Trending Topics */}
//         {trendingTopics.map((topic, index) => (
//           <div
//             key={index}
//             className="mb-4 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 cursor-pointer transition"
//           >
//             {topic.image ? (
//               <div className="flex items-center gap-3">
//                 <img
//                   src={topic.image || "/placeholder.svg"}
//                   alt={topic.title}
//                   className="w-12 h-12 rounded-lg object-cover"
//                 />
//                 <div>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm">{topic.category}</p>
//                   <p className="text-gray-900 dark:text-white font-semibold">{topic.title}</p>
//                 </div>
//               </div>
//             ) : (
//               <div>
//                 <p className="text-gray-600 dark:text-gray-400 text-sm">{topic.category}</p>
//                 <p className="text-gray-900 dark:text-white font-semibold">{topic.title}</p>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">{topic.posts} posts</p>
//               </div>
//             )}
//           </div>
//         ))}

//         {/* Show More */}
//         <button className="mt-2 text-blue-500 hover:underline text-sm font-medium">Show more</button>
//       </div>

//       {/* Who to Follow Section */}
//       <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-4">
//         <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Who to follow</h2>
//         {whoToFollow.map((user, index) => (
//           <div key={index} className="flex items-center justify-between mb-4">
//             <div className="flex items-center">
//               <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-10 h-10 rounded-full mr-3" />
//               <div>
//                 <p className="text-gray-900 dark:text-white font-semibold">{user.name}</p>
//                 <p className="text-gray-600 dark:text-gray-400 text-sm">{user.handle}</p>
//               </div>
//             </div>
//             <button className="bg-black dark:bg-white text-white dark:text-black text-sm font-bold py-1 px-4 rounded-full hover:bg-opacity-80 transition duration-200">
//               Follow
//             </button>
//           </div>
//         ))}
//         <button className="mt-2 text-blue-500 hover:underline text-sm font-medium">Show more</button>
//       </div>
//     </aside>
//   )
// }

// export default Trending





// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { useSelector,useDispatch } from "react-redux";
// import { FiChevronRight } from "react-icons/fi";
// import { fetchSuggestedCommunities } from "../../store/communitySlice";

// const NEWS_TOKEN =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY3NzBlYjUyOTY2ZDAxZTA0NTAzNmQ5NyJ9LCJpYXQiOjE3NDkxNDIzMzMsImV4cCI6MTc4MDY3ODMzM30.IWHLiqISHuNJSrv4OoLI-SYe16BwoY9M7D-mJ9W5Tzg";

// const api = axios.create({
//   headers: { "X-News-Token": NEWS_TOKEN },
// });

// const Trending = () => {
//   const navigate = useNavigate();

//   const [groups, setGroups] = useState([]);
//   const [topPosts, setTopPosts] = useState([]);

//   // const dispatch = useDispatch();
//   // const { suggestedStatus } = useSelector((s) => s.community);
//   // const groups =
//     // useSelector((s) => s.community.suggestedCommunities?.data) || [];

//   const [followMap, setFollowMap] = useState({});

//   useEffect(() => {
//     (async () => {
//       try {
//         const gRes = await api.post(
//           "https://api.meebuddy.com/app/v5/common/suggested_communities",
//           { version: "new" }
//         );
//         setGroups(gRes.data?.data?.slice(0, 3) ?? []);

//         // dispatch(fetchSuggestedCommunities());

//         const pRes = await api.post(
//           "https://api.meebuddy.com/app/v5/common/feed",
//           { version: "new" }
//         );
//         setTopPosts(pRes.data?.data?.slice(0, 5) ?? []);
//       } catch (err) {
//         console.error("Trending fetch error:", err);
//       }
//     })();
//   }, []);

//   const timeAgo = (iso) => {
//     const diff = Math.floor((Date.now() - new Date(iso)) / 1000);
//     const min = Math.floor(diff / 60);
//     const hr = Math.floor(min / 60);
//     if (hr) return `${hr}h ago`;
//     if (min) return `${min}m ago`;
//     return "just now";
//   };

//   return (
//     <div className="h-full overflow-y-auto p-4 space-y-6">
//       {/* Suggested Group Section */}
//       <div className="bg-white shadow-md rounded-lg p-4 space-y-2">
//         <div className="flex justify-between items-end">
//           <h3 className="text-sm font-semibold text-gray-800">
//             Suggested Group
//           </h3>
//           <button
//             className="text-xs text-blue-600 font-medium"
//             onClick={() => navigate("/news/all-suggested-communities")}
//           >
//             See All
//           </button>
//         </div>
//         <div className="w-1/4 h-[3px] bg-blue-600 rounded-full my-1" />
//         <div className="space-y-2">
//           {groups.slice(0,3).map((c) => (
//             <div
//               key={c._id}
//               className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50 cursor-pointer"
//               onClick={() => navigate(`/group/${c._id}`)}
//             >
//               <div className="flex items-center gap-2">
//                 <img
//                   src={c.icon || c.cover_icon}
//                   alt={c.name}
//                   className="w-8 h-8 rounded-md object-cover"
//                 />
//                 <div className="flex flex-col">
//                   <span className="text-xs font-semibold text-gray-800">
//                     {c.name}
//                   </span>
//                   <span className="text-[10px] text-gray-500">
//                     {c.members?.length ?? 0} members&nbsp;|&nbsp;
//                     {c.posts?.length ?? 0} posts
//                   </span>
//                 </div>
//               </div>
//               <FiChevronRight className="text-gray-400" />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Top 5 Section */}
//       <div className="bg-white shadow-md rounded-lg p-4 space-y-2">
//         <div className="flex justify-between items-end">
//           <h3 className="text-sm font-semibold text-gray-800">
//             Today's Top 5
//           </h3>
//           <button
//             className="text-xs text-blue-600 font-medium"
//             onClick={() => navigate("/news/top-5")}
//           >
//             See All
//           </button>
//         </div>
//         <div className="w-1/4 h-[3px] bg-blue-600 rounded-full my-1" />
//         <div className="space-y-2">
//           {topPosts.map((p) => (
//             <div
//               key={p._id}
//               className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50 cursor-pointer"
//               onClick={() => navigate(`/post/${p._id}`)}
//             >
              
//               <img
//                 src={
//                   p.news?.image_urls?.[0] ||
//                   p.news?.image_thumb_urls?.[0] ||
//                   "/placeholder.png"
//                 }
//                 alt="thumb"
//                 className="w-10 h-10 rounded-md object-cover flex-none"
//               />
//               <div className="flex flex-col flex-grow mx-2">
//                 <span className="text-xs font-medium text-gray-800 line-clamp-2">
//                   {p.news?.title}
//                 </span>
//                 <div className="flex items-center gap-1 text-[10px] text-gray-500">
//                   <span>{timeAgo(p.news?.isoDate)}</span>
                  
//                   <img
//                     src={p.community?.icon}
//                     alt="src"
//                     className="w-3 h-3 rounded-full"
//                   />
//                   <span className="font-semibold text-[10px] text-blue-700">
//                     {p.community?.name}
//                   </span>
//                 </div>
//               </div>
//               <FiChevronRight className="text-gray-400 flex-none" />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Trending;





import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

/* ------------------------------------------------------------------
   CONFIG
-------------------------------------------------------------------*/
const NEWS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY3NzBlYjUyOTY2ZDAxZTA0NTAzNmQ5NyJ9LCJpYXQiOjE3NDkxNDIzMzMsImV4cCI6MTc4MDY3ODMzM30.IWHLiqISHuNJSrv4OoLI-SYe16BwoY9M7D-mJ9W5Tzg";

const api = axios.create({
  headers: { "X-News-Token": NEWS_TOKEN },
});

/* ------------------------------------------------------------------
   COMPONENT
-------------------------------------------------------------------*/
const Trending = () => {
  const navigate = useNavigate();

  /* local state */
  const [groups, setGroups]   = useState([]);
  const [topPosts, setTopPosts] = useState([]);

  /* ref that survives remounts */
  const hasFetched = useRef(false);

  /* ----------------------------------------------------------------
     FETCH ONCE
  -----------------------------------------------------------------*/

  console.log("lengths are:",groups.length,topPosts.length)
  useEffect(() => {
    if (groups.length != 0 && topPosts.length != 0) {
      // already loaded once → skip fetching
      return;
    }

    (async () => {
      try {
        /* Suggested Groups */
        const gRes = await api.post(
          "https://api.meebuddy.com/app/v5/common/suggested_communities",
          { version: "new" }
        );

        /* Today's Top 5 */
        const pRes = await api.post(
          "https://api.meebuddy.com/app/v5/common/feed",
          { version: "new" }
        );

        setGroups(gRes.data?.data?.slice(0, 3) ?? []);
        setTopPosts(pRes.data?.data?.slice(0, 5) ?? []);
      } catch (err) {
        console.error("Trending fetch error:", err);
      }
    })();
  }, []);

  /* helper: time‑ago ------------------------------------------------*/
  const timeAgo = (iso) => {
    const diff = Math.floor((Date.now() - new Date(iso)) / 1000);
    const min  = Math.floor(diff / 60);
    const hr   = Math.floor(min / 60);
    if (hr)  return `${hr}h ago`;
    if (min) return `${min}m ago`;
    return "just now";
  };

  /* ----------------------------------------------------------------
     UI
  -----------------------------------------------------------------*/
  return (
    <div className="h-full overflow-y-auto p-4 space-y-6">
      {/* ───── Suggested Group ───── */}
      <div className="bg-white shadow-md rounded-lg p-4 space-y-2">
        <div className="flex justify-between items-end">
          <h3 className="text-sm font-semibold text-gray-800">
            Suggested Group
          </h3>
          <button
            className="text-xs text-blue-600 font-medium"
            onClick={() => navigate("/news/all-suggested-communities")}
          >
            See All
          </button>
        </div>
        <div className="w-1/4 h-[3px] bg-blue-600 rounded-full my-1" />

        <div className="space-y-2">
          {groups.map((c) => (
            <div
              key={c._id}
              className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50 cursor-pointer"
              onClick={() => navigate(`/group/${c._id}`)}
            >
              <div className="flex items-center gap-2">
                <img
                  src={c.icon || c.cover_icon}
                  alt={c.name}
                  className="w-8 h-8 rounded-md object-cover"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-800">
                    {c.name}
                  </span>
                  <span className="text-[10px] text-gray-500">
                    {c.members?.length ?? 0} members&nbsp;|&nbsp;
                    {c.posts?.length ?? 0} posts
                  </span>
                </div>
              </div>
              <FiChevronRight className="text-gray-400" />
            </div>
          ))}
        </div>
      </div>

      {/* ───── Today's Top 5 ───── */}
      <div className="bg-white shadow-md rounded-lg p-4 space-y-2">
        <div className="flex justify-between items-end">
          <h3 className="text-sm font-semibold text-gray-800">
            Today's Top 5
          </h3>
          <button
            className="text-xs text-blue-600 font-medium"
            onClick={() => navigate("/news/top-5")}
          >
            See All
          </button>
        </div>
        <div className="w-1/4 h-[3px] bg-blue-600 rounded-full my-1" />

        <div className="space-y-2">
          {topPosts.map((p) => (
            <div
              key={p._id}
              className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50 cursor-pointer"
              onClick={() => navigate(`/post/${p._id}`)}
            >
              <img
                src={
                  p.news?.image_urls?.[0] ||
                  p.news?.image_thumb_urls?.[0] ||
                  "/placeholder.png"
                }
                alt="thumb"
                className="w-10 h-10 rounded-md object-cover flex-none"
              />
              <div className="flex flex-col flex-grow mx-2">
                <span className="text-xs font-medium text-gray-800 line-clamp-2">
                  {p.news?.title}
                </span>
                <div className="flex items-center gap-1 text-[10px] text-gray-500">
                  <span>{timeAgo(p.news?.isoDate)}</span>
                  ·
                  <img
                    src={p.community?.icon}
                    alt="src"
                    className="w-3 h-3 rounded-full"
                  />
                  <span className="font-semibold text-[10px] text-blue-700">
                    {p.community?.name}
                  </span>
                </div>
              </div>
              <FiChevronRight className="text-gray-400 flex-none" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Trending;
