// import  {useEffect, useState, useRef, useCallback } from "react";
// import axios from "axios";
// import { useSelector, useDispatch } from "react-redux";
// import ContentWithReadMore from "./components/ContentWithReadMore";
// import { setModelOpen } from "../../store/feedSlice";
// import { updatePostDislike, updatePostLike } from "../../store/feedSlice";
// import { useNavigate } from "react-router-dom";
// import { setSelectedTab } from "../../store/feedSlice";
// import { useParams } from "react-router-dom";
// import LoadingPosts from "./components/LoadingPosts";
// import Header from "./components/Header";
// import ImageWithOverlay from "./components/ImageWithOverlay";
// import ActionRow from "./components/ActionRow";
// import Footer from "./components/Footer";
// import NotFound from "../../Pages/404/NotFound";


// const TagData = () => {

//   console.log("FROM TAGDATA COMPONENT")  

//   const { id: tagIdFromRoute,postId} = useParams();
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state.user);
//   const navigate = useNavigate();
//   const [loading,setLoading] = useState(false)
//   const { id, label } = useSelector((state) => state.feed.selectedTab);
//   const openedCardId = useSelector((state) => state.feed.modelOpen);
//   const videoMenuId = useSelector((state) => state.feed.videoModelOpen);
//   const [data, setData] = useState([]);
//   const [lastId, setLastId] = useState("");;
//   const observer = useRef();
//   const [playingPostId, setPlayingPostId] = useState(null);
//   const modalRef = useRef(null);
//   const isLikedByUser = data?.liked_users?.includes(user);
//   const isDislikedByUser = data.disliked_users?.includes(user);
//   const [hasMorePosts,setHasMorePosts] = useState(true);


//   console.log("from the tagIdFromRoute from TagData page",tagIdFromRoute)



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


//   console.log("HasMorePosts value is:,loading",hasMorePosts,loading)
//   console.log("tagIdFromRoute is",tagIdFromRoute);
//   console.log("id is:",id);


//   const fetchMoreData = async (last_id) => {
//   if (loading || !hasMorePosts) return;
//   setLoading(true);
//   try {
//     const res = await axios.post(
//       "https://api.meebuddy.com/app/v5/common/feed",
//       {
//         bookmarks: false,
//         country: "IN",
//         category: id,
//         last_id: last_id,
//         tag_id: tagIdFromRoute,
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
//     if (newPosts.length > 0) {
//       setLastId(newPosts[newPosts.length - 1]._id);
//     }
//   } catch (err) {
//     console.error("Error fetching more data:", err);
//   }
//   setLoading(false);
// };



// useEffect(() => {
//  setData([]);
//   setLastId("");

//   setHasMorePosts(true);
//   setLoading(false);
//    fetchMoreData("");
// }, [tagIdFromRoute]);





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


// if (!loading && data.length === 0) {
//   return <NotFound/>;
// }

//   return (
//     <div  className="max-w-4xl mx-auto md:px-2 px-2 space-y-6">
//       {data?.map((item, index) => {
//         const news = item.news;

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

// export default TagData;













import { useEffect, useState, useRef, useCallback } from "react";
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
import VideoOverlay from "./VideoComponents/VideoOverlay";
import VideoHeader from "./VideoComponents/VideoHeader";


const TagData = () => {

    console.log("FROM TAGDATA COMPONENT")

    const { id: tagIdFromRoute, postId } = useParams();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.user);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false)
    const { id, label } = useSelector((state) => state.feed.selectedTab);
    const openedCardId = useSelector((state) => state.feed.modelOpen);
    const videoMenuId = useSelector((state) => state.feed.videoModelOpen);
    const [data, setData] = useState([]);
    const [lastId, setLastId] = useState("");;
    const observer = useRef();
    const [playingPostId, setPlayingPostId] = useState(null);
    const modalRef = useRef(null);
    const isLikedByUser = data?.liked_users?.includes(user);
    const isDislikedByUser = data.disliked_users?.includes(user);
    const [hasMorePosts, setHasMorePosts] = useState(true);


    console.log("from the tagIdFromRoute from TagData page", tagIdFromRoute)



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
                    country: "IN",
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


    console.log("HasMorePosts value is:,loading", hasMorePosts, loading)
    console.log("tagIdFromRoute is", tagIdFromRoute);
    console.log("id is:", id);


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
                    tag_id: tagIdFromRoute,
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
        setLastId("");

        setHasMorePosts(true);
        setLoading(false);
        fetchMoreData("");
    }, [tagIdFromRoute]);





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
        return <NotFound />;
    }

    return (
        <div className="max-w-4xl mx-auto md:px-2 px-2 space-y-6">
            {data?.map((item, index) => {
                const news = item.news;
                return (
                    <div
                        key={index}
                        ref={index === data.length - 1 ? lastCardRef : null}
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
                    >
                        {news?.image_urls?.length > 0 ? (
                            <>
                                {/* Header */}
                                <Header
                                    item={item}
                                    index={index}
                                    handleBookmarkToggle={handleBookmarkToggle}
                                />

                                {/* Image with Overlay */}
                                <ImageWithOverlay item={item} />

                                {/* Action Row */}
                                <ActionRow
                                    togglePlay={togglePlay}
                                    playingPostId={playingPostId}
                                    label={label}
                                    item={item}
                                />

                                {/* Content */}
                                <div className="px-4 text-gray-700 dark:text-gray-300 text-sm">
                                    <ContentWithReadMore text={news?.content} />
                                </div>

                                {/* FullArticle Button */}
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


                                {/* Tags */}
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
                                    ref={modalRef}
                                />
                            </>
                        ) : (
                            <>
                                {/* Video Header */}
                                <VideoHeader item={item} index={index} handleBookmarkToggle={handleBookmarkToggle} />

                                {/* Video Overlay */}
                                <VideoOverlay
                                    item={item}
                                    postId={item.news._id}
                                    playingPostId={playingPostId}
                                    setPlayingPostId={setPlayingPostId}
                                    openedMenuId={videoMenuId} // this prop will soon be renamed in the next step
                                    setOpenedMenuId={(id) => dispatch(setVideoModelOpen(id))}
                                />




                                {/* Title */}
                                {news?.title && (
                                    <h2 className="md:text-lg text-sm font-semibold text-gray-900 dark:text-white px-4 mt-2">
                                        {news.title}
                                    </h2>
                                )}



                                {/* Tags */}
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
                                    ref={modalRef}
                                />
                            </>
                        )}

                    </div>
                );


            })}

            {loading && <LoadingPosts />}

        </div>
    );
};

export default TagData;










