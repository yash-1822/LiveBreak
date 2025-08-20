// import { useEffect, useState, useRef, useCallback } from "react";
// import axios from "axios";
// import { useSelector, useDispatch } from "react-redux";
// import { setModelOpen, setVideoModelOpen } from "../../store/feedSlice";
// import { updatePostDislike, updatePostLike } from "../../store/feedSlice";
// import { useNavigate } from "react-router-dom";
// import { setSelectedTab } from "../../store/feedSlice";
// import LoadingPosts from "./components/LoadingPosts";
// import Footer from "./components/Footer";
// import NotFound from "../../Pages/404/NotFound";
// import VideoOverlay from "./VideoComponents/VideoOverlay";
// import VideoHeader from "./VideoComponents/VideoHeader";


// const VideoclipsData = () => {

//     const dispatch = useDispatch();
//     const { user } = useSelector((state) => state.user);
//     const navigate = useNavigate();
//     const [loading, setLoading] = useState(false)
//     const { id } = useSelector((state) => state.feed.selectedTab);
//     const openedCardId = useSelector((state) => state.feed.modelOpen);
//     const videoMenuId = useSelector((state) => state.feed.videoModelOpen);
//     const [data, setData] = useState([]);
//     const [lastId, setLastId] = useState("");;
//     const observer = useRef();
//     const [playingPostId, setPlayingPostId] = useState(null);
//     const modalRef = useRef(null);
//     const isLikedByUser = data?.liked_users?.includes(user);
//     const isDislikedByUser = data.disliked_users?.includes(user);
//     const [hasMorePosts, setHasMorePosts] = useState(true);


//     const togglePlay = (postId) => {
//         setPlayingPostId((prevId) => (prevId === postId ? null : postId));
//     };


//     const handleLike = (index) => {
//         if (!isDislikedByUser) {
//             dispatch(updatePostLike({ post_id: data[index].news._id }));
//         }
//     };

//     const handleDislike = (index) => {
//         if (!isLikedByUser) {
//             dispatch(updatePostDislike({ post_id: data[index]._id }));
//         }
//     };

//     const hashTagTab = (id) => {
//         navigate(`/tag/${id}`);
//         dispatch(setSelectedTab({ id: "", label: "common" }));
//     }



//     const handleBookmarkToggle = async (postId, index) => {
//         const token = localStorage.getItem("news-token");

//         try {
//             const response = await axios.post(
//                 "https://api.meebuddy.com/app/v5/news/post/marked",
//                 {
//                     country: "IN",
//                     post_id: postId,
//                     mark: true,
//                     version: "new",
//                 },
//                 {
//                     headers: {
//                         "X-News-Token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NDg5NDkyOTAsImV4cCI6MTc1MTM2ODQ5MH0.hn-i88cb2myKKsFAjx24YZNeWKmHTk717ArCYthqTYc",
//                     },
//                 }
//             );

//             const updatedPost = response.data.data.post;

//             // Update that post’s marked_users in state
//             setData((prevData) =>
//                 prevData.map((item, i) =>
//                     i === index
//                         ? {
//                             ...item,
//                             news: {
//                                 ...item.news,
//                                 marked_users: updatedPost.marked_users,
//                             },
//                         }
//                         : item
//                 )
//             );
//         } catch (error) {
//             console.error("Failed to toggle bookmark:", error);
//         }
//     };


//     useEffect(() => {
//         window.scrollTo({ top: 0, behavior: "auto" }); // or behavior: "auto"
//     }, [id]);


    
//     console.log("id from videoclipsData is :",id);


//     useEffect(() => {
//         const handleClickOutside = (e) => {
//             if (modalRef.current && !modalRef.current.contains(e.target)) {
//                 dispatch(setModelOpen(null));
//             }
//         };
//         if (openedCardId || videoMenuId) {
//             document.addEventListener("mousedown", handleClickOutside);
//         } else {
//             document.removeEventListener("mousedown", handleClickOutside);
//         }
//         return () => {
//             document.removeEventListener("mousedown", handleClickOutside);
//         };
//     }, [openedCardId]);


//     const fetchMoreData = async (last_id) => {
//         console.log("loading and hasMorePosts is:",loading,hasMorePosts)
//         if (loading || !hasMorePosts) {
//             console.log("function is returned");
//             return;
//         }
           
//         setLoading(true);
//         try {
//             const res = await axios.post(
//                 "https://api.meebuddy.com/app/v5/common/feed",
//                 {
//                     bookmarks: false,
//                     country: "IN",
//                     category: id,
//                     last_id: last_id,
//                     type: "VideoPost",
//                     version: "new",
//                 },
//                 {
//                     headers: {
//                         "x-news-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4MzgwMDY2ZjJiMTdmM2RmNjRiNDYyNSJ9LCJpYXQiOjE3NDg1MDA1ODIsImV4cCI6MTc1MDkxOTc4Mn0.s4lLVnMHtFoV8LBdnPnpHnV2syJAAEyQ_M9GDMj_MVA",
//                     },
//                 }
//             );
//             console.log("i am yash")
//             const newPosts = res.data?.data || [];
//             setHasMorePosts(newPosts.length > 0);
//             setData(prev => [...prev, ...newPosts]);
//             if (newPosts.length > 0) {
//                 setLastId(newPosts[newPosts.length - 1]._id);
//             }
//         } catch (err) {
//             console.error("Error fetching more data:", err);
//         }
//         setLoading(false);
//     };



//     useEffect(() => {
//         setData([]);
//         setLastId("");
//         setHasMorePosts(true);
//         setLoading(false);
//         fetchMoreData("");
//     }, [id]);


//     const lastCardRef = useCallback(node => {
//         if (loading) return;
//         if (observer.current) observer.current.disconnect();
//         observer.current = new IntersectionObserver(entries => {
//             if (entries[0].isIntersecting) {
//                 fetchMoreData(lastId); // fresh reference now
//             }
//         });
//         if (node) observer.current.observe(node);
//     }, [hasMorePosts, fetchMoreData]); // key deps added here


//     if (!loading && data.length === 0) {
//         return <NotFound />;
//     }

//     return (
//         <div className="max-w-4xl mx-auto md:px-2 px-2 space-y-6">
//             {data?.map((item, index) => {
//                 const news = item.news;

//                 return (
//                     <div
//                         key={index}
//                         ref={index === data.length - 1 ? lastCardRef : null}
//                         className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
//                     >
//                         {/* Header */}
//                         <VideoHeader item={item} index={index} handleBookmarkToggle={handleBookmarkToggle} />


//                         {/* <VideoOverlay item={item}/> */}
//                         <VideoOverlay
//                             item={item}
//                             postId={item.news._id}
//                             playingPostId={playingPostId}
//                             setPlayingPostId={setPlayingPostId}
//                             openedMenuId={videoMenuId} // this prop will soon be renamed in the next step
//                             setOpenedMenuId={(id) => dispatch(setVideoModelOpen(id))}
//                         />


//                         {/* Title */}
//                         {news?.title && (
//                             <h2 className="md:text-lg text-sm font-semibold text-gray-900 dark:text-white px-4 mt-2">
//                                 {news.title}
//                             </h2>
//                         )}


//                         {/*#tags*/}
//                         {item.tags?.length > 0 && (
//                             <div className="flex flex-wrap gap-2 px-4 py-2">
//                                 {item.tags.map((tag) => (
//                                     <span
//                                         key={tag._id}
//                                         className="text-blue-600 text-sm font-medium cursor-pointer"
//                                         onClick={() => hashTagTab(tag._id)}
//                                     >
//                                         {tag.name}
//                                     </span>
//                                 ))}
//                             </div>
//                         )}


//                         {/* Footer */}
//                         <Footer
//                             item={item}
//                             index={index}
//                             isLikedByUser={isLikedByUser}
//                             isDislikedByUser={isDislikedByUser}
//                             handleLike={handleLike}
//                             handleDislike={handleDislike}
//                             ref={modalRef} // forwardRef works here
//                         />
//                     </div>

//                 );
//             })}

//             {loading && <LoadingPosts />}

//         </div>
//     );
// };

// export default VideoclipsData;








import { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { setModelOpen, setVideoModelOpen } from "../../store/feedSlice";
import { updatePostDislike, updatePostLike } from "../../store/feedSlice";
import { useNavigate } from "react-router-dom";
import { setSelectedTab } from "../../store/feedSlice";
import LoadingPosts from "./components/LoadingPosts";
import Footer from "./components/Footer";
import NotFound from "../../Pages/404/NotFound";
import VideoOverlay from "./VideoComponents/VideoOverlay";
import VideoHeader from "./VideoComponents/VideoHeader";


const VideoclipsData = () => {

    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.user);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false)
    const { id } = useSelector((state) => state.feed.selectedTab);
    // const selectedTab = useSelector((state) => state.feed.selectedTab);
    // const { id, label } = selectedTab;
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
    const activeCategoryRef = useRef(id);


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
    }, [id]);


    
    console.log("id from videoclipsData is :",id);


    useEffect(() => {
        const handleClickOutside = (e) => {
            if (modalRef.current && !modalRef.current.contains(e.target)) {
                dispatch(setModelOpen(null));
            }
        };
        if (openedCardId || videoMenuId) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [openedCardId]);


    const fetchMoreData = async (last_id) => {
        console.log("loading and hasMorePosts is:",loading,hasMorePosts)
        if (loading || (!hasMorePosts && last_id !== "")) {
            console.log("function is returned");
            return;
        }
           
        setLoading(true);
        try {
            const res = await axios.post(
                "https://api.meebuddy.com/app/v5/common/feed",
                {
                    bookmarks: false,
                    country: "IN",
                    category: id,
                    last_id: last_id,
                    type: "VideoPost",
                    version: "new",
                },
                {
                    headers: {
                        "x-news-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4MzgwMDY2ZjJiMTdmM2RmNjRiNDYyNSJ9LCJpYXQiOjE3NDg1MDA1ODIsImV4cCI6MTc1MDkxOTc4Mn0.s4lLVnMHtFoV8LBdnPnpHnV2syJAAEyQ_M9GDMj_MVA",
                    },
                }
            );
            console.log("i am yash")
            const newPosts = res.data?.data || [];
            if (activeCategoryRef.current !== id) return;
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
        activeCategoryRef.current = id;
        setData([]);
        setLastId("");
        setHasMorePosts(true);
        setLoading(false);
        fetchMoreData("");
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
                        {/* Header */}
                        <VideoHeader item={item} index={index} handleBookmarkToggle={handleBookmarkToggle} />


                        {/* <VideoOverlay item={item}/> */}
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

export default VideoclipsData;










