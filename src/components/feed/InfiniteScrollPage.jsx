// import React, { useEffect, useState, useRef, useCallback } from "react";
// import axios from "axios";
// import { MdOutlineArticle } from "react-icons/md";
// import { useSelector, useDispatch } from "react-redux";
// import ContentWithReadMore from "./ContentWithReadMore";
// import { FaShareAlt } from "react-icons/fa";
// import { BiLike } from "react-icons/bi";
// import { BiDislike } from "react-icons/bi";
// import { FiEye } from "react-icons/fi";
// import { FaMessage } from "react-icons/fa6";
// import { setModelOpen } from "../../store/feedSlice";
// import { CiMenuKebab } from "react-icons/ci";
// import MenuOptions from "./MenuOptions";
// import { BiSolidLike } from "react-icons/bi";
// import { BiSolidDislike } from "react-icons/bi";
// import { updatePostDislike, updatePostLike } from "../../store/feedSlice";
// import { useNavigate } from "react-router-dom";
// import { setSelectedTab } from "../../store/feedSlice";
// import { useParams } from "react-router-dom";
// import LoadingPosts from "./LoadingPosts";
// import getTimeAgo from "../../utils/getTimeAgo";
// import { fetchPosts } from "../../store/feedSlice";


// const InfiniteScrollPage = () => {

//   const { id: tagIdFromRoute } = useParams();
//   const dispatch = useDispatch();
//   const { user, status, error } = useSelector((state) => state.user);
//   const data1 = useSelector((state) => state.feed.posts)
//   const navigate = useNavigate();
//   const { id, label } = useSelector((state) => state.feed.selectedTab);



//   const openedCardId = useSelector((state) => state.feed.modelOpen);
//   const [data, setData] = useState([]);
//   const [lastId, setLastId] = useState("");
//   const [loading, setLoading] = useState(false);
//   const observer = useRef();
//   const [playingPostId, setPlayingPostId] = useState(null);

//   const modalRef = useRef(null);

//   const isLikedByUser = data?.liked_users?.includes(user);
//   const isDislikedByUser = data.disliked_users?.includes(user);


//   const togglePlay = (postId) => {
//     setPlayingPostId((prevId) => (prevId === postId ? null : postId));
//   };


//   const handleLike = (index) => {
//     if (!isDislikedByUser) {
//       dispatch(updatePostLike({ post_id: data[index].news._id }));
//     }
//   };

//   const handleDislike = (index) => {
//     if (!isLikedByUser) {
//       dispatch(updatePostDislike({ post_id: data[index]._id }));
//     }
//   };

//   const hashTagTab = (id) => {
//     navigate(`/tag/${id}`);
//     dispatch(setSelectedTab({ id: "", label: "common" }));
//   }


//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (modalRef.current && !modalRef.current.contains(e.target)) {

//         dispatch(setModelOpen(null));
//       }
//     };
//     if (openedCardId) {
//       document.addEventListener("mousedown", handleClickOutside);
//     } else {
//       document.removeEventListener("mousedown", handleClickOutside);
//     }
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [openedCardId]);


//   console.log("slected tab id is", id);


//   const fetchMoreData = useCallback(async () => {
//     if (loading) return;
//     setLoading(true);
//     try {
//       const res = await axios.post(
//         "https://api.meebuddy.com/app/v5/news/feed",
//         {
//           bookmarks: false,
//           country: "IN",
//           category: id,
//           last_id: lastId,
//           post_id: "",
//           tag_id: tagIdFromRoute || "",
//           type: "",
//           version: "new",
//         },
//         {
//           headers: {
//             "x-news-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4MzgwMDY2ZjJiMTdmM2RmNjRiNDYyNSJ9LCJpYXQiOjE3NDg1MDA1ODIsImV4cCI6MTc1MDkxOTc4Mn0.s4lLVnMHtFoV8LBdnPnpHnV2syJAAEyQ_M9GDMj_MVA",
//           },
//         }
//       );
//       const newPosts = res.data?.data || [];
//       setData(prev => [...prev, ...newPosts]);
//       if (newPosts.length > 0) {
//         setLastId(newPosts[newPosts.length - 1]._id);
//       }
//     } catch (err) {
//       console.error("Error fetching more data:", err);
//     }
//     setLoading(false);
//   }, [id, lastId, loading])


//   console.log("selected tab is", id)

//   useEffect(() => {
//     setData([]);
//     setLastId("");
//     fetchMoreData();
//   }, [id, tagIdFromRoute]);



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
//     <div className="max-w-4xl mx-auto md:px-2 px-2 space-y-6">
//       {data?.map((item, index) => {
//         const news = item.news;
//         const postedBy = item.posted_by;
//         const community = item.community;

//         return (
//           <div
//             key={index}
//             ref={index === data.length - 1 ? lastCardRef : null}
//             className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
//           >
//             {/* Header */}
//             <div className="flex items-center md:p-4 p-3 space-x-3">
//               <img
//                 src={community?.icon}
//                 alt="icon"
//                 className="md:w-10 md:h-10 h-8 w-8  rounded-full object-cover border"
//               />
//               <div>
//                 <p className="text-sm font-semibold text-gray-800 dark:text-white">{community?.name}</p>
//                 <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">{postedBy?.name}</p>
//               </div>
//               <div >
//                 <p className="text-[10px] font-semibold -mt-3 -ms-2 text-gray-500 dark:text-white">{getTimeAgo(item?.createdAt, true)}</p>
//               </div>
//             </div>


//             {/* Image with title overlay */}
//             <div className="px-3">
//               <div className="relative rounded-xl overflow-hidden">
//                 <img
//                   src={news?.image_urls[0]}
//                   alt="news"
//                   className="w-full md:h-80 h-60 object-cover"
//                 />
//                 <div className="absolute text-center bottom-0 w-full bg-gradient-to-t from-black/90 to-transparent text-white px-4 py-2 md:text-lg text-sm font-bold">
//                   {news?.title}
//                 </div>
//               </div>
//             </div>


//             {/* Action Row */}
//             <div className="flex justify-between items-center p-4">


//               <style>
//                 {`
//                     @keyframes wave {
//                       0% { transform: translateX(0); }
//                       100% { transform: translateX(-40%); }
//                     }
//                     .wave-motion {
//                       animation: wave 2s linear infinite;
//                     }
//                 `}
//               </style>

//               <div className="relative flex items-center justify-center">




//                 <button
//                   onClick={() => togglePlay(news._id)}
//                   className={`relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border-2 ${playingPostId === news._id ? 'border-blue-500' : 'border-blue-500'
//                     } text-blue-600 bg-white overflow-hidden`}
//                 >
//                   {playingPostId === news._id && (
//                     <div className="absolute inset-0 z-0 flex items-center justify-center">
//                       <svg
//                         className="w-[200%] h-1/2 wave-motion opacity-60 text-blue-400"
//                         viewBox="0 0 100 20"
//                         preserveAspectRatio="none"
//                       >
//                         <path
//                           d="M0 10 Q 10 0, 20 10 T 40 10 T 60 10 T 80 10 T 100 10"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="3"
//                         />
//                       </svg>
//                     </div>
//                   )}
//                   <div className="relative z-10">
//                     {playingPostId === news._id ? (
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         fill="currentColor"
//                         viewBox="0 0 24 24"
//                         className="w-5 h-5 md:w-6 md:h-6"
//                       >
//                         <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
//                       </svg>
//                     ) : (
//                       <svg
//                         className="w-5 h-5 md:w-7 md:h-7"
//                         fill="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path d="M8 5v14l11-7z" />
//                       </svg>
//                     )}
//                   </div>
//                 </button>


//               </div>


//               <div className="flex space-x-2">
//                 <button className="flex items-center bg-red-600 px-3 py-2  dark:bg-gray-700 rounded-full text-xs md:text-sm font-bold  dark:text-white text-white">
//                   {label ? label : "Common"}
//                 </button>
//                 <button className="flex items-center px-3 py-2 bg-blue-500 dark:bg-gray-700 rounded-full text-xs md:text-sm font-bold  dark:text-white text-white">
//                   <MdOutlineArticle className="mr-1" /> Similar Articles
//                 </button>
//               </div>
//             </div>

//             {/* Content */}
//             <div className="px-4 text-gray-700 dark:text-gray-300 text-sm">
//               <ContentWithReadMore text={news?.content} />
//             </div>


//             {/* FullArticle BUtton */}
//             <div className="px-4 mt-3 md:mt-1 flex justify-end">
//               <a
//                 href={news.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-block font-bold bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-md shadow transition duration-200"
//               >
//                 Full Article
//               </a>
//             </div>



//             {/*#tags*/}
//             {item.tags?.length > 0 && (
//               <div className="flex flex-wrap gap-2 px-4 py-2">
//                 {item.tags.map((tag) => (
//                   <span
//                     key={tag._id}
//                     className="text-blue-600 text-sm font-medium cursor-pointer"
//                     onClick={() => hashTagTab(tag._id)}
//                   >
//                     {tag.name}
//                   </span>
//                 ))}
//               </div>
//             )}


//             {/* Footer */}
//             <div className="flex justify-between items-center px-4 py-3 border-t border-gray-200 dark:border-gray-700 text-sm">
//               <div className="flex space-x-4 text-gray-600 dark:text-gray-300">
//                 <div className="flex gap-1 justify-center items-center">
//                   <FiEye className="w-4 h-4" />
//                   <span className="font-semibold">{item?.views || 0}</span>
//                 </div>


//                 <button onClick={() => handleLike(index)} className="flex items-center gap-1">
//                   {isLikedByUser ? (
//                     <BiSolidLike className="text-blue-600" size={22} />
//                   ) : (
//                     <BiLike className="text-gray-600" size={22} />
//                   )}

//                 </button>

//                 {/* <button >Submit</button> */}

//                 <button onClick={() => handleDislike(index)} className="flex items-center gap-1">
//                   {isDislikedByUser ? (
//                     <BiSolidDislike className="text-red-600" size={22} />
//                   ) : (
//                     <BiDislike className="text-gray-600" size={22} />
//                   )}

//                 </button>


//                 <span><FaMessage className="w-4 h-4 text-blue-500" /></span>
//               </div>
//               <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400 relative">
//                 {/* <img src="https://img.icons8.com/color/24/whatsapp--v1.png" alt="WhatsApp" className="w-6 h-6 cursor-pointer" /> */}
//                 <button
//                   onClick={() =>
//                     window.open(
//                       `https://wa.me/?text=${encodeURIComponent(news?.title + " - " + news?.link)}`,
//                       "_blank"
//                     )
//                   }
//                   className=""
//                 >
//                   {/* <FaWhatsapp /> */}
//                   <img src="https://img.icons8.com/color/24/whatsapp--v1.png" alt="WhatsApp" className="w-6 h-6 cursor-pointer" />
//                 </button>

//                 {/* Share Button */}
//                 <div className="relative z-50 mt-1">
//                   <button onClick={() => dispatch(setModelOpen(item._id + "_share"))} className="focus:outline-none">
//                     <span className="text-lg text-blue-800"> <FaShareAlt /> </span>
//                   </button>
//                   {openedCardId === item._id + "_share" &&
//                     <MenuOptions ref={modalRef} type="share" data={data[index]} />
//                   }
//                 </div>

//                 {/* 3-dot Menu */}
//                 <div className="relative  mt-1">
//                   <button onClick={() => dispatch(setModelOpen(item._id + "_menu"))} className="focus:outline-none">
//                     <span className="text-lg text-blue-800"><CiMenuKebab /></span>
//                   </button>
//                   {openedCardId === item._id + "_menu" &&
//                     <MenuOptions ref={modalRef} type="menu" />
//                   }
//                 </div>

//               </div>
//             </div>
//           </div>

//         );
//       })}

//       {/* {loading && <p className="text-center text-gray-400">Loading more...</p>} */}
//       {loading &&  <LoadingPosts/>}
//       {/* {loading && <div className="text-center"><LoadingPosts /></div>} */}

//     </div>
//   );
// };

// export default InfiniteScrollPage;




// import React, { useEffect, useState, useRef, useCallback } from "react";
// import { MdOutlineArticle } from "react-icons/md";
// import axios from "axios";
// import { useSelector, useDispatch } from "react-redux";
// import ContentWithReadMore from "./ContentWithReadMore";
// import { FaShareAlt } from "react-icons/fa";
// import { BiLike } from "react-icons/bi";
// import { BiDislike } from "react-icons/bi";
// import { FiEye } from "react-icons/fi";
// import { FaMessage } from "react-icons/fa6";
// import { setModelOpen } from "../../store/feedSlice";
// import { CiMenuKebab } from "react-icons/ci";
// import MenuOptions from "./MenuOptions";
// import { BiSolidLike } from "react-icons/bi";
// import { BiSolidDislike } from "react-icons/bi";
// import { updatePostDislike, updatePostLike } from "../../store/feedSlice";
// import { useNavigate } from "react-router-dom";
// import { setSelectedTab } from "../../store/feedSlice";
// import { useParams } from "react-router-dom";
// import LoadingPosts from "./LoadingPosts";
// import getTimeAgo from "../../utils/getTimeAgo";
// import { fetchPosts } from "../../store/feedSlice";
// import { useLocation } from "react-router-dom";
// import { BsBookmark, BsBookmarkFill } from "react-icons/bs";


// const InfiniteScrollPage = () => {

//   const { id: tagIdFromRoute,postId } = useParams();
//   const [activeId,setActiveId] = useState(postId)
//   const dispatch = useDispatch();
//   const { user, status } = useSelector((state) => state.user);
//   const navigate = useNavigate();
//   const { id, label } = useSelector((state) => state.feed.selectedTab);
//   const location = useLocation();
//   const isBookmarkRoute = location.pathname === "/bookmarks";


//   const userId = "683ed9155713379ae046fc75";
//   const openedCardId = useSelector((state) => state.feed.modelOpen);
//   const [data, setData] = useState([]);
//   const [lastId, setLastId] = useState("");
//   // const [loading, setLoading] = useState(false);
//   const observer = useRef();
//   const [playingPostId, setPlayingPostId] = useState(null);

//   const modalRef = useRef(null);

//   const isLikedByUser = data?.liked_users?.includes(user);
//   const isDislikedByUser = data.disliked_users?.includes(user);

//   const { posts, loading, error, hasMore, page } = useSelector(state => state.feed);


//   const togglePlay = (postId) => {
//     setPlayingPostId((prevId) => (prevId === postId ? null : postId));
//   };


//   const handleLike = (index) => {
//     if (!isDislikedByUser) {
//       dispatch(updatePostLike({ post_id: data[index].news._id }));
//     }
//   };

//   const handleDislike = (index) => {
//     if (!isLikedByUser) {
//       dispatch(updatePostDislike({ post_id: data[index]._id }));
//     }
//   };

//   const hashTagTab = (id) => {
//     navigate(`/tag/${id}`);
//     dispatch(setSelectedTab({ id: "", label: "common" }));
//   }



//   const handleBookmarkToggle = async (postId, index) => {
//   const token = localStorage.getItem("news-token");

//   try {
//     const response = await axios.post(
//       "https://api.meebuddy.com/app/v5/news/post/marked",
//       {
//         country:"IN",
//         post_id: postId,
//         mark: true,
//         version: "new",
//       },
//       {
//         headers: {
//           "X-News-Token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NDg5NDkyOTAsImV4cCI6MTc1MTM2ODQ5MH0.hn-i88cb2myKKsFAjx24YZNeWKmHTk717ArCYthqTYc",
//         },
//       }
//     );

//     const updatedPost = response.data.data.post;

//     // Update that post’s marked_users in state
//     setData((prevData) =>
//       prevData.map((item, i) =>
//         i === index
//           ? {
//               ...item,
//               news: {
//                 ...item.news,
//                 marked_users: updatedPost.marked_users,
//               },
//             }
//           : item
//       )
//     );
//   } catch (error) {
//     console.error("Failed to toggle bookmark:", error);
//   }
// };



//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (modalRef.current && !modalRef.current.contains(e.target)) {

//         dispatch(setModelOpen(null));
//       }
//     };
//     if (openedCardId) {
//       document.addEventListener("mousedown", handleClickOutside);
//     } else {
//       document.removeEventListener("mousedown", handleClickOutside);
//     }
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [openedCardId]);
  



//   const fetchMoreData = useCallback(async () => {

//     if (loading || !hasMore) return;

//     try {
//       const resultAction = await dispatch(fetchPosts({
//         last_id: lastId,
//         category: id,
//       }));

//       const payload = resultAction.payload;

//       if (payload?.posts?.length > 0) {
//         console.log("postslength is:",payload?.posts?.length)
//         setData(prev => [...prev, ...payload.posts]);
//         setLastId(payload.lastPost);
//       }
//     } catch (err) {
//       console.error("Error fetching more data:", err);
//     }
//   }, [dispatch, tagIdFromRoute, lastId, id,hasMore]);



//   useEffect(() => {
//     setActiveId("")
//   },[id])

//   useEffect(() => {
//   setLastId("");
// }, [location.pathname]);

//   useEffect(() => {
//     setData([]);
//     setLastId("");
//     fetchMoreData();
//   }, [id, tagIdFromRoute]);
  






// console.log("tgIDFRomRoute is :",tagIdFromRoute)
// console.log("data is",data);




//   const lastCardRef = useCallback(node => {
//     if (loading) return;
//     if (observer.current) observer.current.disconnect();
//     observer.current = new IntersectionObserver(entries => {
//       if (entries[0].isIntersecting) {
//         fetchMoreData();
//       }
//     });
//     if (node) observer.current.observe(node);
//   }, [loading, fetchMoreData,hasMore]);

//   return (
//     <div  className="max-w-4xl mx-auto md:px-2 px-2 space-y-6">
//       {data?.map((item, index) => {
//         const news = item.news;
//         const postedBy = item.posted_by;
//         const community = item.community;

//         return (
//           <div
//             key={index}
//             ref={index === data.length - 1 ? lastCardRef : null}
//             // ref={index === data.length - 1 && data.length > 0 ? lastCardRef : null}

//             className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
//           >
//             {/* Header */}

//             <div className="flex justify-between items-center md:p-4 p-3">
//   <div className="flex items-center space-x-3">
//     <img
//       src={community?.icon}
//       alt="icon"
//       className="md:w-10 md:h-10 h-8 w-8  rounded-full object-cover border"
//     />
//     <div>
//       <p className="text-sm font-semibold text-gray-800 dark:text-white">{community?.name}</p>
//       <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">{postedBy?.name}</p>
//     </div>
//     <p className="text-[10px] font-semibold -mt-3 -ms-2 text-gray-500 dark:text-white">
//       {getTimeAgo(item?.createdAt, true)}
//     </p>
//   </div>

//   {/* Bookmark Icon */}
//   <button onClick={() => handleBookmarkToggle(item._id, index)}>
//     {news?.marked_users?.includes(userId) ? (
//       <BsBookmarkFill size={20} className="text-blue-600" />
//     ) : (
//       <BsBookmark size={20} className="text-gray-500" />
//     )}
//     {/* <BsBookmark size={20} className="text-gray-500" /> */}
//   </button>
// </div>



//             {/* Image with title overlay */}
//             <div className="px-3">
//               <div className="relative rounded-xl overflow-hidden">
//                 <img
//                   src={news?.image_urls[0]}
//                   alt="news"
//                   className="w-full md:h-80 h-60 object-cover"
//                 />
//                 <div className="absolute text-center bottom-0 w-full bg-gradient-to-t from-black/90 to-transparent text-white px-4 py-2 md:text-lg text-sm font-bold">
//                   {news?.title}
//                 </div>
//               </div>
//             </div>


//             {/* Action Row */}
//             <div className="flex justify-between items-center p-4">


//               <style>
//                 {`
//                     @keyframes wave {
//                       0% { transform: translateX(0); }
//                       100% { transform: translateX(-40%); }
//                     }
//                     .wave-motion {
//                       animation: wave 2s linear infinite;
//                     }
//                 `}
//               </style>

//               <div className="relative flex items-center justify-center">



//                 <button
//                   onClick={() => togglePlay(news._id)}
//                   className={`relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border-2 ${playingPostId === news._id ? 'border-blue-500' : 'border-blue-500'
//                     } text-blue-600 bg-white overflow-hidden`}
//                 >
//                   {playingPostId === news._id && (
//                     <div className="absolute inset-0 z-0 flex items-center justify-center">
//                       <svg
//                         className="w-[200%] h-1/2 wave-motion opacity-60 text-blue-400"
//                         viewBox="0 0 100 20"
//                         preserveAspectRatio="none"
//                       >
//                         <path
//                           d="M0 10 Q 10 0, 20 10 T 40 10 T 60 10 T 80 10 T 100 10"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="3"
//                         />
//                       </svg>
//                     </div>
//                   )}
//                   <div className="relative z-10">
//                     {playingPostId === news._id ? (
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         fill="currentColor"
//                         viewBox="0 0 24 24"
//                         className="w-5 h-5 md:w-6 md:h-6"
//                       >
//                         <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
//                       </svg>
//                     ) : (
//                       <svg
//                         className="w-5 h-5 md:w-7 md:h-7"
//                         fill="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path d="M8 5v14l11-7z" />
//                       </svg>
//                     )}
//                   </div>
//                 </button>
//               </div>


//               <div className="flex space-x-2">
//                 <button className="flex items-center bg-red-600 px-3 py-2  dark:bg-gray-700 rounded-full text-xs md:text-sm font-bold  dark:text-white text-white">
//                   {label ? label : "Common"}
//                 </button>
//                 <button className="flex items-center px-3 py-2 bg-blue-500 dark:bg-gray-700 rounded-full text-xs md:text-sm font-bold  dark:text-white text-white">
//                   <MdOutlineArticle className="mr-1" /> Similar Articles
//                 </button>
//               </div>
//             </div>

//             {/* Content */}
//             <div className="px-4 text-gray-700 dark:text-gray-300 text-sm">
//               <ContentWithReadMore text={news?.content} />
//             </div>


//             {/* FullArticle BUtton */}
//             <div className="px-4 mt-3 md:mt-1 flex justify-end">
//               <a
//                 href={news.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-block font-bold bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-md shadow transition duration-200"
//               >
//                 Full Article
//               </a>
//             </div>



//             {/*#tags*/}
//             {item.tags?.length > 0 && (
//               <div className="flex flex-wrap gap-2 px-4 py-2">
//                 {item.tags.map((tag) => (
//                   <span
//                     key={tag._id}
//                     className="text-blue-600 text-sm font-medium cursor-pointer"
//                     onClick={() => hashTagTab(tag._id)}
//                   >
//                     {tag.name}
//                   </span>
//                 ))}
//               </div>
//             )}


//             {/* Footer */}
//             <div className="flex justify-between items-center px-4 py-3 border-t border-gray-200 dark:border-gray-700 text-sm">
//               <div className="flex space-x-4 text-gray-600 dark:text-gray-300">
//                 <div className="flex gap-1 justify-center items-center">
//                   <FiEye className="w-4 h-4" />
//                   <span className="font-semibold">{item?.views || 0}</span>
//                 </div>


//                 <button onClick={() => handleLike(index)} className="flex items-center gap-1">
//                   {isLikedByUser ? (
//                     <BiSolidLike className="text-blue-600" size={22} />
//                   ) : (
//                     <BiLike className="text-gray-600" size={22} />
//                   )}

//                 </button>


//                 <button onClick={() => handleDislike(index)} className="flex items-center gap-1">
//                   {isDislikedByUser ? (
//                     <BiSolidDislike className="text-red-600" size={22} />
//                   ) : (
//                     <BiDislike className="text-gray-600" size={22} />
//                   )}

//                 </button>


//                 <span><FaMessage className="w-4 h-4 text-blue-500" /></span>
//               </div>
//               <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400 relative">
//                 <button
//                   onClick={() =>
//                     window.open(
//                       `https://wa.me/?text=${encodeURIComponent(news?.title + " - " + news?.link)}`,
//                       "_blank"
//                     )
//                   }
//                   className=""
//                 >
//                   {/* <FaWhatsapp /> */}
//                   <img src="https://img.icons8.com/color/24/whatsapp--v1.png" alt="WhatsApp" className="w-6 h-6 cursor-pointer" />
//                 </button>

//                 {/* Share Button */}
//                 <div className="relative z-50 mt-1">
//                   <button onClick={() => dispatch(setModelOpen(item._id + "_share"))} className="focus:outline-none">
//                     <span className="text-lg text-blue-800"> <FaShareAlt /> </span>
//                   </button>
//                   {openedCardId === item._id + "_share" &&
//                     <MenuOptions ref={modalRef} type="share" data={data[index]} />
//                   }
//                 </div>

//                 {/* 3-dot Menu */}
//                 <div className="relative  mt-1">
//                   <button onClick={() => dispatch(setModelOpen(item._id + "_menu"))} className="focus:outline-none">
//                     <span className="text-lg text-blue-800"><CiMenuKebab /></span>
//                   </button>
//                   {openedCardId === item._id + "_menu" &&
//                     <MenuOptions ref={modalRef} type="menu" />
//                   }
//                 </div>

//               </div>
//             </div>
//           </div>

//         );
//       })}

//       {loading && <LoadingPosts />}

//     </div>
//   );
// };

// export default InfiniteScrollPage;




//Complete working code


// import React, { useEffect, useState, useRef, useCallback } from "react";
// import axios from "axios";
// import { useSelector, useDispatch } from "react-redux";
// import ContentWithReadMore from "./ContentWithReadMore";
// import { setModelOpen } from "../../store/feedSlice";
// import { updatePostDislike, updatePostLike } from "../../store/feedSlice";
// import { useNavigate } from "react-router-dom";
// import { setSelectedTab } from "../../store/feedSlice";
// import { useParams } from "react-router-dom";
// import LoadingPosts from "./LoadingPosts";
// import { fetchPosts } from "../../store/feedSlice";
// import { useLocation } from "react-router-dom";
// import Header from "./components/Header";
// import ImageWithOverlay from "./components/ImageWithOverlay";
// import ActionRow from "./components/ActionRow";
// import Footer from "./components/Footer";


// const InfiniteScrollPage = () => {

//   const { id: tagIdFromRoute,postId } = useParams();
//   const [activeId,setActiveId] = useState(postId)
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state.user);
//   const navigate = useNavigate();
//   const [loading,setLoading] = useState(false)
//   const { id, label } = useSelector((state) => state.feed.selectedTab);
//   const location = useLocation();
//   const isBookmarkRoute = location.pathname === "/bookmarks";
//   const openedCardId = useSelector((state) => state.feed.modelOpen);
//   const [data, setData] = useState([]);
//   const [lastId, setLastId] = useState("");;
//   const observer = useRef();
//   const [playingPostId, setPlayingPostId] = useState(null);
//   const modalRef = useRef(null);
//   const isLikedByUser = data?.liked_users?.includes(user);
//   const isDislikedByUser = data.disliked_users?.includes(user);
//   const [hasMorePosts,setHasMorePosts] = useState(true);



//   const togglePlay = (postId) => {
//     setPlayingPostId((prevId) => (prevId === postId ? null : postId));
//   };


//   const handleLike = (index) => {
//     if (!isDislikedByUser) {
//       dispatch(updatePostLike({ post_id: data[index].news._id }));
//     }
//   };

//   const handleDislike = (index) => {
//     if (!isLikedByUser) {
//       dispatch(updatePostDislike({ post_id: data[index]._id }));
//     }
//   };

//   const hashTagTab = (id) => {
//     navigate(`/tag/${id}`);
//     dispatch(setSelectedTab({ id: "", label: "common" }));
//   }



//   const handleBookmarkToggle = async (postId, index) => {
//   const token = localStorage.getItem("news-token");

//   try {
//     const response = await axios.post(
//       "https://api.meebuddy.com/app/v5/news/post/marked",
//       {
//         country:"IN",
//         post_id: postId,
//         mark: true,
//         version: "new",
//       },
//       {
//         headers: {
//           "X-News-Token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NDg5NDkyOTAsImV4cCI6MTc1MTM2ODQ5MH0.hn-i88cb2myKKsFAjx24YZNeWKmHTk717ArCYthqTYc",
//         },
//       }
//     );

//     const updatedPost = response.data.data.post;

//     // Update that post’s marked_users in state
//     setData((prevData) =>
//       prevData.map((item, i) =>
//         i === index
//           ? {
//               ...item,
//               news: {
//                 ...item.news,
//                 marked_users: updatedPost.marked_users,
//               },
//             }
//           : item
//       )
//     );
//   } catch (error) {
//     console.error("Failed to toggle bookmark:", error);
//   }
// };


// useEffect(() => {
//   window.scrollTo({ top: 0, behavior: "auto" }); // or behavior: "auto"
// }, [id, tagIdFromRoute]);


//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (modalRef.current && !modalRef.current.contains(e.target)) {

//         dispatch(setModelOpen(null));
//       }
//     };
//     if (openedCardId) {
//       document.addEventListener("mousedown", handleClickOutside);
//     } else {
//       document.removeEventListener("mousedown", handleClickOutside);
//     }
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [openedCardId]);
  

//   console.log("HasMorePosts value is:",hasMorePosts)


//   const fetchMoreData = async (last_id) => {
//   if (loading || !hasMorePosts) return;
//   setLoading(true);
//   try {
//     const res = await axios.post(
//       "https://api.meebuddy.com/app/v5/news/feed",
//       {
//         bookmarks: false,
//         country: "IN",
//         category: id,
//         last_id: last_id,
//         post_id: "",
//         tag_id: tagIdFromRoute || "",
//         type: "",
//         version: "new",
//       },
//       {
//         headers: {
//           "x-news-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4MzgwMDY2ZjJiMTdmM2RmNjRiNDYyNSJ9LCJpYXQiOjE3NDg1MDA1ODIsImV4cCI6MTc1MDkxOTc4Mn0.s4lLVnMHtFoV8LBdnPnpHnV2syJAAEyQ_M9GDMj_MVA",
//         },
//       }
//     );

//     const newPosts = res.data?.data || [];
//     setHasMorePosts(newPosts.length > 0);
//     setData(prev => [...prev, ...newPosts]);
//     // setLoading(false);
//     if (newPosts.length > 0) {
//       setLastId(newPosts[newPosts.length - 1]._id);
//     }
//   } catch (err) {
//     console.error("Error fetching more data:", err);
//   }
//   setLoading(false);
// };


// useEffect(() => {
//     setData([]);
//   setLastId("");
//   fetchMoreData("");
// }, [id, tagIdFromRoute]);


// console.log("data is",data)

// useEffect(() => {
//   setHasMorePosts(true)
//   setLastId("")
// },[location.pathname])

// const lastCardRef = useCallback(node => {
//   if (loading) return;
//   if (observer.current) observer.current.disconnect();
//   observer.current = new IntersectionObserver(entries => {
//     if (entries[0].isIntersecting) {
//       fetchMoreData(lastId); // fresh reference now
//     }
//   });
//   if (node) observer.current.observe(node);
// }, [hasMorePosts, fetchMoreData]); // key deps added here


//   return (
//     <div  className="max-w-4xl mx-auto md:px-2 px-2 space-y-6">
//       {data?.map((item, index) => {
//         const news = item.news;
//         const postedBy = item.posted_by;
//         const community = item.community;

//         return (
//           <div
//             key={index}
//             ref={index === data.length - 1 ? lastCardRef : null}
//             className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
//           >
//             {/* Header */}
//           <Header item = {item} index = {index} handleBookmarkToggle= {handleBookmarkToggle} />


//             {/* Image with title overlay */}
//             <ImageWithOverlay item={item}/>


//             {/* Action Row */}
//             <ActionRow togglePlay={togglePlay} playingPostId={playingPostId} label={label} item={item} />

//             {/* Content */}
//             <div className="px-4 text-gray-700 dark:text-gray-300 text-sm">
//               <ContentWithReadMore text={news?.content} />
//             </div>


//             {/* FullArticle BUtton */}
//             <div className="px-4 mt-3 md:mt-1 flex justify-end">
//               <a
//                 href={news.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-block font-bold bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-md shadow transition duration-200"
//               >
//                 Full Article
//               </a>
//             </div>



//             {/*#tags*/}
//             {item.tags?.length > 0 && (
//               <div className="flex flex-wrap gap-2 px-4 py-2">
//                 {item.tags.map((tag) => (
//                   <span
//                     key={tag._id}
//                     className="text-blue-600 text-sm font-medium cursor-pointer"
//                     onClick={() => hashTagTab(tag._id)}
//                   >
//                     {tag.name}
//                   </span>
//                 ))}
//               </div>
//             )}


//             {/* Footer */}
//         <Footer
//             item={item}
//             index={index}
//             isLikedByUser={isLikedByUser}
//             isDislikedByUser={isDislikedByUser}
//             handleLike={handleLike}
//             handleDislike={handleDislike}
//             ref={modalRef} // forwardRef works here
//       />
//           </div>

//         );
//       })}

//       {loading && <LoadingPosts />}

//     </div>
//   );
// };

// export default InfiniteScrollPage;







import React, { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import ContentWithReadMore from "./components/ContentWithReadMore";
import { setModelOpen } from "../../store/feedSlice";
import { updatePostDislike, updatePostLike } from "../../store/feedSlice";
import { useNavigate } from "react-router-dom";
import { setSelectedTab } from "../../store/feedSlice";
import { useParams } from "react-router-dom";
import LoadingPosts from "./components/LoadingPosts";
import Header from "./components/Header";
import ImageWithOverlay from "./components/ImageWithOverlay";
import ActionRow from "./components/ActionRow";
import Footer from "./components/Footer";
import NotFound from "../../Pages/404/NotFound";


const InfiniteScrollPage = () => {

  console.log("FROM INFINTESCROLLPAGE COMPONENT") 

  const { id: tagIdFromRoute,postId } = useParams();
  const [activeId,setActiveId] = useState(postId)
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [loading,setLoading] = useState(false)
  const { id, label } = useSelector((state) => state.feed.selectedTab);
  const openedCardId = useSelector((state) => state.feed.modelOpen);
  const [data, setData] = useState([]);
  const [lastId, setLastId] = useState("");;
  const observer = useRef();
  const [playingPostId, setPlayingPostId] = useState(null);
  const modalRef = useRef(null);
  const isLikedByUser = data?.liked_users?.includes(user);
  const isDislikedByUser = data.disliked_users?.includes(user);
  const [hasMorePosts,setHasMorePosts] = useState(true);



  const togglePlay = (postId) => {
    setPlayingPostId((prevId) => (prevId === postId ? null : postId));
  };


  const handleLike = (index) => {
    if (!isDislikedByUser) {
      dispatch(updatePostLike({ post_id: data[index].news._id }));
    }
  };

  const handleDislike = (index) => {
    if (!isLikedByUser) {
      dispatch(updatePostDislike({ post_id: data[index]._id }));
    }
  };

  const hashTagTab = (id) => {
    navigate(`/tag/${id}`);
    dispatch(setSelectedTab({ id: "", label: "common" }));
  }



  const handleBookmarkToggle = async (postId, index) => {
  const token = localStorage.getItem("news-token");

  try {
    const response = await axios.post(
      "https://api.meebuddy.com/app/v5/news/post/marked",
      {
        country:"IN",
        post_id: postId,
        mark: true,
        version: "new",
      },
      {
        headers: {
          "X-News-Token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NDg5NDkyOTAsImV4cCI6MTc1MTM2ODQ5MH0.hn-i88cb2myKKsFAjx24YZNeWKmHTk717ArCYthqTYc",
        },
      }
    );

    const updatedPost = response.data.data.post;

    // Update that post’s marked_users in state
    setData((prevData) =>
      prevData.map((item, i) =>
        i === index
          ? {
              ...item,
              news: {
                ...item.news,
                marked_users: updatedPost.marked_users,
              },
            }
          : item
      )
    );
  } catch (error) {
    console.error("Failed to toggle bookmark:", error);
  }
};


useEffect(() => {
  window.scrollTo({ top: 0, behavior: "auto" }); // or behavior: "auto"
}, [id, tagIdFromRoute]);



  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {

        dispatch(setModelOpen(null));
      }
    };
    if (openedCardId) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openedCardId]);
  

  console.log("HasMorePosts value is:,loading",hasMorePosts,loading)
  console.log("tagIdFromRoute is",tagIdFromRoute);
  console.log("id is:",id);


  const fetchMoreData = async (last_id) => {
  if (loading || !hasMorePosts) return;
  setLoading(true);
  try {
    const res = await axios.post(
      "https://api.meebuddy.com/app/v5/common/feed",
      {
        bookmarks: false,
        country: "IN",
        category: id,
        last_id: last_id,
        post_id: activeId,
        tag_id: tagIdFromRoute || "",
        type: "",
        version: "new",
      },
      {
        headers: {
          "x-news-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4MzgwMDY2ZjJiMTdmM2RmNjRiNDYyNSJ9LCJpYXQiOjE3NDg1MDA1ODIsImV4cCI6MTc1MDkxOTc4Mn0.s4lLVnMHtFoV8LBdnPnpHnV2syJAAEyQ_M9GDMj_MVA",
        },
      }
    );

    const newPosts = res.data?.data || [];
    setHasMorePosts(newPosts.length > 0);
    setData(prev => [...prev, ...newPosts]);
    if (newPosts.length > 0) {
      setLastId(newPosts[newPosts.length - 1]._id);
    }
  } catch (err) {
    console.error("Error fetching more data:", err);
  }
  setLoading(false);
};


useEffect(() => {
    setData([]);
  setLastId("")
  fetchMoreData("");
}, [id,activeId]);


useEffect(() => {
    setActiveId("")
}, [id]);




const lastCardRef = useCallback(node => {
  if (loading) return;
  if (observer.current) observer.current.disconnect();
  observer.current = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      fetchMoreData(lastId); // fresh reference now
    }
  });
  if (node) observer.current.observe(node);
}, [hasMorePosts, fetchMoreData]); // key deps added here


if (!loading && data.length === 0) {
  return <NotFound/>;
}

  return (
    <div  className="max-w-4xl mx-auto md:px-2 px-2 space-y-6">
      {data?.map((item, index) => {
        const news = item.news;
        const postedBy = item.posted_by;
        const community = item.community;

        return (
          <div
            key={index}
            ref={index === data.length - 1 ? lastCardRef : null}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
          >
            {/* Header */}
          <Header item = {item} index = {index} handleBookmarkToggle= {handleBookmarkToggle} />


            {/* Image with title overlay */}
            <ImageWithOverlay item={item}/>


            {/* Action Row */}
            <ActionRow togglePlay={togglePlay} playingPostId={playingPostId} label={label} item={item} />

            {/* Content */}
            <div className="px-4 text-gray-700 dark:text-gray-300 text-sm">
              <ContentWithReadMore text={news?.content} />
            </div>


            {/* FullArticle BUtton */}
            <div className="px-4 mt-3 md:mt-1 flex justify-end">
              <a
                href={news.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-bold bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-md shadow transition duration-200"
              >
                Full Article
              </a>
            </div>



            {/*#tags*/}
            {item.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 px-4 py-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag._id}
                    className="text-blue-600 text-sm font-medium cursor-pointer"
                    onClick={() => hashTagTab(tag._id)}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            )}


            {/* Footer */}
        <Footer
            item={item}
            index={index}
            isLikedByUser={isLikedByUser}
            isDislikedByUser={isDislikedByUser}
            handleLike={handleLike}
            handleDislike={handleDislike}
            ref={modalRef} // forwardRef works here
      />
          </div>

        );
      })}

      {loading && <LoadingPosts />}

    </div>
  );
};

export default InfiniteScrollPage;






