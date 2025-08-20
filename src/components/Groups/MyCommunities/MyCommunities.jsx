import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import placeholder from "../../../assets/logo.png";          // fallback image
import {
  fetchMyCommunities,      // 👈🏽 NEW thunk
  clearMyCommunities
} from "../../../store/communitySlice";

const IconSkeleton = () => (
  <div className="w-20 h-20 rounded-lg bg-gray-300 dark:bg-gray-700 animate-pulse" />
);

const CommunityIconsSlider = () => {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();


  const { myStatus, myCommunities } = useSelector((s) => s.community);
  const token = useSelector((s) => s.auth.token);


  const [followMap, setFollowMap] = useState({});
  const toggleFollow = (id) =>
    setFollowMap((m) => ({ ...m, [id]: !m[id] }));


  useEffect(() => {
    if (token) dispatch(fetchMyCommunities());
    // return () => dispatch(clearMyCommunities());          // tidy up on unmount
  }, [dispatch, token]);


  const list =
    Array.isArray(myCommunities) ? myCommunities : myCommunities?.data ?? [];


  return (
    <div className="w-full">
      {/* header row */}
      <div className="flex justify-between items-end">
        <h2 className="md:text-lg text-md font-semibold text-blue-800">Communities</h2>
        <button
          className="text-blue-600 text-sm font-medium"
          onClick={() => navigate("/news/all-communities")}
        >
          See&nbsp;All
        </button>
      </div>
      <div className="w-1/5 h-[3px] md:h-1 bg-blue-600 rounded-full mb-4" />

      {/* horizontal scroller */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {myStatus === "loading" && !list.length
          ? [...Array(6)].map((_, k) => <IconSkeleton key={k} />)
          : list.map((c) => (
              <div
                key={c._id}
                className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden cursor-pointer"
                onClick={() => navigate(`/group/${c._id}`)}
                title={c.name}
              >
                {/* icon */}
                <img
                  src={c.icon || c.cover_icon || placeholder}
                  alt={c.name}
                  className="w-full h-full object-cover"
                />


                {/* name overlay */}
                <span className="absolute inset-x-0 bottom-0 text-[10px] font-bold text-center text-white bg-black/50">
                  {c.name}
                </span>
              </div>
            ))}
      </div>
    </div>
  );
};

export default CommunityIconsSlider;
