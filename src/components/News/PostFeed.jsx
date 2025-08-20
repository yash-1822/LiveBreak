// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useInView } from "react-intersection-observer";
// import NewsCard from "./NewsCard";
// import { fetchPosts, clearFeed } from "../../store/feedSlice";

// const SkeletonLoader = () => (
//   <div className="bg-white dark:bg-gray-900 mt-3 rounded-lg shadow-lg p-4 w-[93%] md:w-full mx-auto border dark:border-gray-700 animate-pulse">
//     {/* Reporter Info Skeleton */}
//     <div className="flex items-start space-x-4">
//       <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full" />
//       <div>
//         <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
//         <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded mt-2" />
//       </div>
//     </div>

//     {/* News Details Skeleton */}
//     <div className="mt-3">
//       <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
//       <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded mt-2" />
//       <div className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700 rounded mt-2" />
//     </div>

//     {/* Media Content Skeleton */}
//     <div className="mt-3 h-48 bg-gray-200 dark:bg-gray-700 rounded-lg" />

//     {/* Location and Time Skeleton */}
//     <div className="mt-3 flex items-center">
//       <div className="h-3 w-48 bg-gray-200 dark:bg-gray-700 rounded" />
//       <div className="h-3 w-32 bg-gray-200 dark:bg-gray-700 rounded ml-2" />
//     </div>

//     {/* Interaction Buttons Skeleton */}
//     <div className="mt-3 flex justify-between">
//       <div className="flex space-x-4">
//         <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
//         <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
//         <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
//       </div>
//     </div>
//   </div>
// );

// const PostFeed = () => {
//   const dispatch = useDispatch();
//   const { posts, loading, hasMore } = useSelector((state) => state.feed);
//   const [page, setPage] = useState(1);

//   const { ref, inView } = useInView({
//     threshold: 0,
//     rootMargin: "100px", // Load before reaching bottom
//   });

//   // Initial load
//   useEffect(() => {
//     dispatch(clearFeed());
//     dispatch(fetchPosts({ page: 1 }));
//   }, [dispatch]);

//   // Handle infinite scroll
//   useEffect(() => {
//     if (inView && hasMore && !loading) {
//       const nextPage = page + 1;
//       dispatch(fetchPosts({ page: nextPage }));
//       setPage(nextPage);
//     }
//   }, [inView, hasMore, loading, dispatch, page]);

//   return (
//     <div className="flex flex-col items-center w-full ">
//       {posts.length > 0 &&
//         posts.map((post, index) => (
//           <NewsCard key={post._id || index} data={post} />
//         ))}

//       {!loading && posts.length > 0 && (
//         <p className="text-gray-600 dark:text-gray-300">No posts available.</p>
//       )}

//       {/* Infinite Scroll Trigger */}
//       <div ref={ref} className="w-full">
//         {loading && (
//           <div className="flex flex-col gap-4 w-full">
//             <SkeletonLoader />
//             <SkeletonLoader />
//           </div>
//         )}
//       </div>

//       {!hasMore && posts.length > 0 && (
//         <p className="text-gray-600 dark:text-gray-300 py-4">
//           No more posts to load.
//         </p>
//       )}

//       {!loading && posts.length === 0 && (
//         <p className="text-gray-600 dark:text-gray-300">No posts available.</p>
//       )}
//     </div>
//   );
// };

// export default PostFeed;





// import React, { useEffect, useRef, useCallback,useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { MdOutlineArticle, MdLocalActivity, MdGroups, MdLocalLibrary, MdVideoLibrary } from "react-icons/md";
// import getTimeAgo from "../../utils/getTimeAgo";
// import { fetchPosts } from "../../store/feedSlice";

// const ExploreIcons = [
//   { icon: <MdOutlineArticle />, label: "Posters" },
//   { icon: <MdLocalLibrary />, label: "Magazines" },
//   { icon: <MdVideoLibrary />, label: "V Clips" },
//   { icon: <MdGroups />, label: "Groups" },
//   { icon: <MdLocalActivity />, label: "Local" },
// ];

// const PostFeed = () => {
//   const dispatch = useDispatch();
//   const { posts, hasMore, loading } = useSelector((state) => state.feed);
//   const observer = useRef();
//   const [data, setData] = useState([]);
//   const [lastId, setLastId] = useState("");


// const fetchMoreData = useCallback(async () => {
//     try {
//       const resultAction = await dispatch(fetchPosts({page:1}));

//       const payload = resultAction.payload;

//       if (payload?.posts?.length > 0) {
//         setData(prev => [...prev, ...payload.posts]);
//         setLastId(payload.lastPost);
//       }
//     } catch (err) {
//       console.error("Error fetching more data:", err);
//     }
//   }, [dispatch, lastId]);

//   useEffect(() => {
//     fetchMoreData();
//   }, []);



//   const lastCardRef = useCallback(node => {
//     if (loading) return;
//     if (observer.current) observer.current.disconnect();
//     observer.current = new IntersectionObserver(entries => {
//       if (entries[0].isIntersecting) {
//         fetchMoreData();
//       }
//     });
//     if (node) observer.current.observe(node);
//   }, [loading, fetchMoreData]);

//   return (
//     <div className="p-4">
//       {/* Explore */}
//       <h2 className="text-xl font-semibold mb-2">Explore</h2>
//       <div className="flex justify-between mb-4">
//         {ExploreIcons.map((item, index) => (
//           <button key={index} className="flex flex-col items-center text-blue-500 hover:text-blue-700">
//             <div className="text-2xl">{item.icon}</div>
//             <span className="text-xs mt-1">{item.label}</span>
//           </button>
//         ))}
//       </div>

//       {/* Recent News Header */}
//       <div className="flex justify-between items-center mb-2">
//         <h2 className="text-xl font-semibold">Recent News</h2>
//         <button className="text-blue-600 text-sm hover:underline">See more</button>
//       </div>

//       {/* News Feed */}
//       <div className="space-y-4">
//         {data.map((post, index) => {
//           return (
//             <div
//               key={index}
//               ref={index === data.length - 1 ? lastCardRef : null}
//               className="flex items-start gap-3 border-b pb-3"
//             >
//               <img
//                 src={post.news.image_urls[0] || ""}
//                 alt="Profile"
//                 className="w-14 h-14 rounded-lg object-cover"
//               />
//               <div>
//                 <div className="font-medium md:text-sm text-xs">{post.news.title}</div>
//                 <div className="text-[10px] mt-1 text-blue-500">{getTimeAgo(post.createdAt)}</div>
//               </div>
//             </div>
//           );
//         })}

//         {loading && <div className="text-center py-4 text-gray-500">Loading more...</div>}
//       </div>
//     </div>
//   );
// };

// export default PostFeed;



import React, { useEffect, useRef, useCallback, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { MdOutlineArticle, MdLocalActivity, MdGroups, MdLocalLibrary, MdVideoLibrary, MdChevronRight } from "react-icons/md";
import getTimeAgo from "../../utils/getTimeAgo";
import { fetchPosts } from "../../store/feedSlice";
import { useNavigate } from "react-router-dom";
import LoadingEffect from "./newsCard_components/LoadingEffect";


const ExploreIcons = [
  { icon: "/Groups.png", label: "Groups" },
  { icon: "/Magazine.png", label: "Magazines" },
  { icon: "/News.png", label: "Posters" },
  { icon: "/videos.png", label: "V Clips" },
  { icon: "/Poster.png", label: "Local" },
];


const PostFeed = () => {
  const dispatch = useDispatch();
  const { hasMore, loading } = useSelector((state) => state.feed);
  const observer = useRef();
  const [data, setData] = useState([]);
  const [lastId, setLastId] = useState("");
  const navigate = useNavigate();
  const userId = useSelector((state) => state.user.userId);

  console.log("User id is:",userId)

  const fetchMoreData = useCallback(async () => {
    try {
      const resultAction = await dispatch(fetchPosts({ page: 1,last_id:lastId }));
      const payload = resultAction.payload;
      if (payload?.posts?.length > 0) {
        setData(prev => [...prev, ...payload.posts]);
        setLastId(payload.lastPost);
      }
    } catch (err) {
      console.error("Error fetching more data:", err);
    }
  }, [dispatch,lastId]);

  useEffect(() => {
    fetchMoreData();
  }, []);

  const lastCardRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        fetchMoreData();
      }
    });
    if (node) observer.current.observe(node);
  }, [fetchMoreData]);

  // When a card is clicked
  const handleCardClick = (postId) => {
    console.log("Post clicked:", postId);
    navigate(`/post/${postId}`);
  };

  return (
    <div className="p-4 mt-6 md:mt-0 bg-white shadow-xl  h-[calc(100vh-100px)] overflow-y-scroll  rounded-lg b cursor-pointer hover:shadow-lg transition">
      {/* Explore */}
      {/* <h2 className="md:text-xl text-lg font-semibold mb-2">Explore</h2> */}
    <div className="mb-4">
  <h2 className="md:text-xl text-lg font-semibold">Explore</h2>
  <div className="h-1 w-[24px] bg-blue-500 rounded-full mt-2" />
</div>

      
<div className="grid grid-cols-5 md:gap-4 gap-2 mb-5">
  {ExploreIcons.map((item, index) => (
    <div
      key={index}
      className="bg-white px-2 rounded-lg shadow flex flex-col items-center p-2 cursor-pointer hover:shadow-md transition"
    >
      <img src={item.icon} alt={item.label} className="w-7 h-6 object-contain mb-1" />
      <span className="text-[10px] md:text-[11px] md:font-semibold text-gray-700 text-center text-nowrap">{item.label}</span>
    </div>
  ))}
</div>


      <div className="flex justify-between items-center mb-4">
  <div>
    <h2 className="md:text-xl text-lg font-semibold">Recent News</h2>
    <div className="h-1 w-1/2 bg-blue-500 rounded-full mt-1" />
  </div>
  <button
    className="text-blue-600 text-sm font-semibold hover:no-underline"
    onClick={() => navigate("/feed")}
  >
    See more
  </button>
</div>


      {/* News Feed */}
      <div className="space-y-4">
        {data.map((post, index) => {
          const isLast = index === data.length - 1;
          return (
            <div
              key={index}
              ref={isLast ? lastCardRef : null}
              className="flex items-center gap-3"
              onClick={() => handleCardClick(post._id)}
            >
              <img
                src={post.news.image_urls[0] || ""}
                alt="Profile"
                className="w-14 h-14 rounded-lg object-cover"
              />
              <div className="flex-1">
                <div className="font-medium md:text-sm text-xs">{post.news.title}</div>
                <div className="text-[10px] mt-1 text-blue-500">{getTimeAgo(post.createdAt)}</div>
              </div>
              <div className="text-gray-400 text-xl flex items-center justify-center">
                <MdChevronRight />
              </div>
            </div>
          );
        })}

        {/* {loading && <div className="text-center py-4 text-gray-500">Loading more...</div>} */}
                {loading && <LoadingEffect/>}

      </div>
    </div>
  );
};

export default PostFeed;


