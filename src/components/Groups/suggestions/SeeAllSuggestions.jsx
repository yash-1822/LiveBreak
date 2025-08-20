import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import image from "../../../assets/image.png"
import {
  RiCheckboxCircleFill,
  RiUser3Fill,
  RiArrowLeftLine,
  RiFilter3Line,
} from "react-icons/ri";
import { fetchSuggestedCommunities } from "../../../store/communitySlice";
import logo from "../../../assets/logo.png";
import { useNavigate } from "react-router-dom";

const CardSkeleton = () => (
  <div className="w-full h-[280px] md:h-[320px] flex flex-col border rounded-lg animate-pulse">
    <div className="h-[55%] bg-gray-300 dark:bg-gray-700 rounded-t-lg" />
    <div className="flex flex-col gap-2 p-3 flex-1">
      <div className="h-4 w-32 bg-gray-300 dark:bg-gray-600 rounded" />
      <div className="h-3 w-20 bg-gray-300 dark:bg-gray-600 rounded" />
      <div className="h-3 w-28 bg-gray-300 dark:bg-gray-600 rounded" />
    </div>
  </div>
);

const SeeAllSuggestions = () => {
  const dispatch = useDispatch();
  const { suggestedStatus } = useSelector((s) => s.community);
  const token = useSelector((s) => s.auth.token);
  const communities = useSelector((s) => s.community.suggestedCommunities?.data) || [];
  const navigate = useNavigate()

  const [followMap, setFollowMap] = useState({});
  const [search, setSearch] = useState("");

  // useEffect(() => {
  //   if (token) dispatch(fetchSuggestedCommunities());
  // }, [dispatch, token]);

  console.log("suggested Status is:",suggestedStatus);

  useEffect(() => {
  if (token && communities.length === 0) {
    dispatch(fetchSuggestedCommunities());
  }
}, [dispatch, token, communities.length]);


  const toggleFollow = (id) =>
    setFollowMap((m) => ({ ...m, [id]: !m[id] }));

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

  const filteredCommunities = communities.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full max-w-xl mx-auto px-2 py-3 mt-7 md:mt-0">
      {/* Top Bar: Back + Search + Filter */}
      <div className="flex items-center justify-between mb-4">
        <RiArrowLeftLine className="text-xl md:text-2xl cursor-pointer text-gray-700" onClick={() => { navigate("/group") }} />
        <input
          type="text"
          placeholder="Search for community"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 mx-3 px-3 py-1.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <RiFilter3Line className="text-xl md:text-2xl text-blue-600 cursor-pointer" />
      </div>

      {/* Suggested For You title */}
      <h2 className="text-lg font-semibold text-blue-800 mb-2">
        Suggested For You
      </h2>
      <div className="w-1/4 h-1 bg-blue-600 rounded-full mb-4" />

      {/* Vertical Scroll List */}
      <div className="flex flex-col gap-4 overflow-y-auto max-h-[80vh] pr-2">
        {suggestedStatus === "loading"
          ? [1, 2, 3].map((k) => <CardSkeleton key={k} />)
          : filteredCommunities.map((c) => (
            <div
              key={c._id}
              className="w-full flex flex-col border rounded-lg shadow-sm"
            onClick={() => navigate(`/group/${c._id}`)}
            >
              {/* cover image */}
              <div className="w-full h-[55%]">
                <img
                  src={c.cover_icon || logo}
                  alt={c.name}
                  className="h-full w-full object-cover rounded-t-lg"
                />
              </div>
              {/* <img
                  src={c.cover_icon || logo}
                  alt={c.name}
                  className="h-[55%] w-full object-cover rounded-t-lg"
                /> */}
              {/* content */}
              <div className="flex flex-col gap-1 p-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-1 font-semibold">
                    {c.name}
                    {c.isVerified && (
                      <RiCheckboxCircleFill className="text-green-500" />
                    )}
                  </div>
                  <button
                    onClick={() => toggleFollow(c._id)}
                    className={`px-3 py-1 text-sm rounded-lg border ${followMap[c._id] ?? c.isFollowing
                        ? "bg-blue-50 text-blue-600 border-blue-400"
                        : "bg-blue-600 text-white"
                      }`}
                  >
                    {followMap[c._id] ?? c.isFollowing
                      ? "Following"
                      : "Follow"}
                  </button>
                </div>
                <span className="text-xs text-gray-500">
                  {c.posts?.length ?? 0} posted
                </span>
                <div className="flex items-center gap-1 mt-1">
                  <div className="flex -space-x-1">{avatars(c)}</div>
                  <span className="text-xs text-gray-500 ml-2">
                    {c.members?.length ?? 0} are following
                  </span>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default SeeAllSuggestions;
