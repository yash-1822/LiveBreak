// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import image from "../../../assets/image.png"
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   RiCheckboxCircleFill,
//   RiUser3Fill,
// } from "react-icons/ri";
// import { fetchSuggestedCommunities,clearSuggestedCommunities } from "../../../store/communitySlice";
// import logo from "../../../assets/logo.png";

// /* ---------- tiny skeleton card while fetch is pending -------- */
// const CardSkeleton = () => (
//   <div className="min-w-[260px] w-[260px] h-[280px] md:w-[300px] md:h-[340px] flex flex-col border rounded-lg animate-pulse">
//     <div className="h-[55%] bg-gray-300 dark:bg-gray-700 rounded-t-lg" />
//     <div className="flex flex-col gap-2 p-3 flex-1">
//       <div className="h-4 w-32 bg-gray-300 dark:bg-gray-600 rounded" />
//       <div className="h-3 w-20 bg-gray-300 dark:bg-gray-600 rounded" />
//       <div className="h-3 w-28 bg-gray-300 dark:bg-gray-600 rounded" />
//     </div>
//   </div>
// );

// const Slider= () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { suggestedStatus } = useSelector((s) => s.community);
//   const token = useSelector((s) => s.auth.token);
//   const communities =
//     useSelector((s) => s.community.suggestedCommunities?.data) || [];

//   const [followMap, setFollowMap] = useState({});
//   const toggleFollow = (id) =>
//     setFollowMap((m) => ({ ...m, [id]: !m[id] }));

//   useEffect(() => {
//     if (token) dispatch(fetchSuggestedCommunities());
//   }, [dispatch, token]);

//   //   useEffect(() => {
//   //     console.log("communities.length is:",communities.length)
//   //   if (token && communities.length === 0) {
//   //     dispatch(fetchSuggestedCommunities());
//   //   }
//   // }, [dispatch, token, communities.length]);


//   /* helper: up to 3 avatars or fallback icon */
// const avatars = () => (
//   <>
//     {[...Array(3)].map((_, i) => (
//       <img
//         key={`avatar-${i}`}
//         src={image}
//         alt="avatar"
//         className="w-6 h-6 rounded-full border-2 border-white -ml-2 first:ml-0"
//       />
//     ))}
//   </>
// );


//   return (
//     <div className="w-full">
//       {/* Header */}
//       <div className="flex justify-between items-end">
//         <h2 className="md:text-lg text-md font-semibold text-blue-800">
//           Suggested&nbsp;For&nbsp;You
//         </h2>
//         <button className="text-blue-600 text-sm font-medium" onClick={() => navigate("/news/all-suggested-communities")}>
//           See&nbsp;All
//         </button>
//       </div> 
      
//       <div className="w-1/5 md:h-1 h-[3px] bg-blue-600 rounded-full mb-4 mt-[2px]" />

//       {/* Horizontal scroll container */}
//       <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 items-start snap-x snap-mandatory">
//       {/* <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 w-full md"> */}
//         {suggestedStatus === "loading"
//           ? [1, 2, 3].map((k) => <CardSkeleton key={k} />)
//           : communities.map((c) => (
//               <div
//                 key={c._id}
//                 className="min-w-[92%]  border rounded-lg cursor-pointer"
//                 onClick={() => navigate(`/group/${c._id}`)}
//               >
//                 {/* cover */}
//                 <img
//                   src={c.cover_icon || logo}
//                   alt={c.name}
//                   className="h-[57%] w-full object-fill rounded-t-lg"
//                 />
//                 {/* body */}
//                 <div className="flex flex-col font-semibold p-3">
//                   {/* title row */}
//                   <div className="flex justify-between items-center">
//                     <div className="flex items-center gap-1 font-bold text-gray-600 text-xs md:text-lg">
//                       {c.name}
//                       {c.isVerified && (
//                         <RiCheckboxCircleFill className="text-green-500" />
//                       )}
//                     </div>
//                     <button
//                       onClick={() => toggleFollow(c._id)}
//                       className={`px-3 py-1 text-sm rounded-lg border ${
//                         followMap[c._id] ?? c.isFollowing
//                           ? "bg-blue-50 text-blue-600 border-blue-400"
//                           : "bg-blue-600 text-white"
//                       }`}
//                     >
//                       {followMap[c._id] ?? c.isFollowing
//                         ? "Following"
//                         : "Follow"}
//                     </button>
//                   </div>

//                   {/* stats */}
//                   <span className="text-[10px] text-gray-500">
//                     {c.posts?.length ?? 0} posted
//                   </span>

//                   {/* followers */}
//                   <div className="flex items-center  mt-1 mb-2 md:mb-0">
//                     <div className="flex -space-x-1">{avatars(c)}</div>
//                     <span className="text-[10px] text-gray-500 ml-2">
//                       {c.members?.length ?? 0} are following
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//       </div>
//     </div>
//   );
// }

// export default Slider






import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import image from "../../../assets/image.png"
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  RiCheckboxCircleFill,
  RiUser3Fill,
} from "react-icons/ri";
import { fetchSuggestedCommunities,clearSuggestedCommunities,fetchMyCommunities } from "../../../store/communitySlice";
import logo from "../../../assets/logo.png";

/* ---------- tiny skeleton card while fetch is pending -------- */
const CardSkeleton = () => (
  <div className="min-w-[260px] w-[260px] h-[280px] md:w-[300px] md:h-[340px] flex flex-col border rounded-lg animate-pulse">
    <div className="h-[55%] bg-gray-300 dark:bg-gray-700 rounded-t-lg" />
    <div className="flex flex-col gap-2 p-3 flex-1">
      <div className="h-4 w-32 bg-gray-300 dark:bg-gray-600 rounded" />
      <div className="h-3 w-20 bg-gray-300 dark:bg-gray-600 rounded" />
      <div className="h-3 w-28 bg-gray-300 dark:bg-gray-600 rounded" />
    </div>
  </div>
);

const Slider= () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { suggestedStatus } = useSelector((s) => s.community);
  const token = useSelector((s) => s.auth.token);
  const communities =
    useSelector((s) => s.community.suggestedCommunities?.data) || [];

  const [followMap, setFollowMap] = useState({});


  // const toggleFollow = (id) =>
  //   setFollowMap((m) => ({ ...m, [id]: !m[id] }));


  const toggleFollow = async (community_id) => {
  try {
    const res = await fetch("https://api.meebuddy.com/app/v5/news/community/join-request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-News-Token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NTAwNjkwMDEsImV4cCI6MTc4MTYwNTAwMX0.6yNnzKOxNbc-SQi8VmjnfbDR-pWRmo6dthc8EPDBN0o"
      },
      body: JSON.stringify({ community_id, version: "new" }),
    });

    const result = await res.json();

    if (res.ok) {
      // Optionally show a toast here
      setFollowMap((m) => ({ ...m, [community_id]: true }));
      dispatch(fetchMyCommunities());
    } else {
      console.error("Join request failed:", result);
    }
  } catch (err) {
    console.error("Error sending join request:", err);
  }
};


  useEffect(() => {
    if (token) dispatch(fetchSuggestedCommunities());
  }, [dispatch, token]);

  //   useEffect(() => {
  //     console.log("communities.length is:",communities.length)
  //   if (token && communities.length === 0) {
  //     dispatch(fetchSuggestedCommunities());
  //   }
  // }, [dispatch, token, communities.length]);


  /* helper: up to 3 avatars or fallback icon */
const avatars = () => (
  <>
    {[...Array(3)].map((_, i) => (
      <img
        key={`avatar-${i}`}
        src={image}
        alt="avatar"
        className="w-6 h-6 rounded-full border-2 border-white -ml-2 first:ml-0"
      />
    ))}
  </>
);


  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex justify-between items-end">
        <h2 className="md:text-lg text-md font-semibold text-blue-800">
          Suggested&nbsp;For&nbsp;You
        </h2>
        <button className="text-blue-600 text-sm font-medium" onClick={() => navigate("/news/all-suggested-communities")}>
          See&nbsp;All
        </button>
      </div> 
      
      <div className="w-1/5 md:h-1 h-[3px] bg-blue-600 rounded-full mb-4 mt-[2px]" />

      {/* Horizontal scroll container */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 items-start snap-x snap-mandatory">
      {/* <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 w-full md"> */}
        {suggestedStatus === "loading"
          ? [1, 2, 3].map((k) => <CardSkeleton key={k} />)
          : communities.map((c) => (
              <div
                key={c._id}
                className="min-w-[92%]  border rounded-lg cursor-pointer"
                onClick={(e) => 
                  {
                    if (e.target.closest("button.follow-btn")) return;
                    navigate(`/group/${c._id}`)
                  }
                }
              >
                {/* cover */}
                <img
                  src={c.cover_icon || logo}
                  alt={c.name}
                  className="h-[57%] w-full object-fill rounded-t-lg"
                />
                {/* body */}
                <div className="flex flex-col font-semibold p-3">
                  {/* title row */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1 font-bold text-gray-600 text-xs md:text-lg">
                      {c.name}
                      {c.isVerified && (
                        <RiCheckboxCircleFill className="text-green-500" />
                      )}
                    </div>
                    <button
                      onClick={(e) => 
                        {
                          e.stopPropagation();
                          toggleFollow(c._id)
                        }
                      }
                      className={`follow-btn px-3 py-1 text-sm rounded-lg border ${
                        followMap[c._id] ?? c.isFollowing
                          ? "bg-blue-50 text-blue-600 border-blue-400"
                          : "bg-blue-600 text-white"
                      }`}
                    >
                      {followMap[c._id] ?? c.isFollowing
                        ? "Following"
                        : "Follow"}
                    </button>
                  </div>

                  {/* stats */}
                  <span className="text-[10px] text-gray-500">
                    {c.posts?.length ?? 0} posted
                  </span>

                  {/* followers */}
                  <div className="flex items-center  mt-1 mb-2 md:mb-0">
                    <div className="flex -space-x-1">{avatars(c)}</div>
                    <span className="text-[10px] text-gray-500 ml-2">
                      {c.members?.length ?? 0} are following
                    </span>
                  </div>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}

export default Slider
