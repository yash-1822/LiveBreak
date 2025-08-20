// import React, {
//   useEffect,
//   useRef,
//   useCallback,
//   useState,
// } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate, useParams } from "react-router-dom";

// import {
//   fetchCommunityFeed,
//   clearCommunityFeed,  
// } from "../../store/CommunityFeedSlice";


// import Header           from "../feed/components/Header";
// import ImageWithOverlay from "../feed/components/ImageWithOverlay";
// import ActionRow        from "../feed/components/ActionRow";
// import ContentWithReadMore from "../feed/components/ContentWithReadMore";
// import Footer           from "../feed/components/Footer";
// import LoadingPosts     from "../feed/components/LoadingPosts";
// import NotFound         from "../../Pages/404/NotFound";

// const Feed = () => {
//   const dispatch = useDispatch();
//   const {
//     posts,
//     loading,
//     hasMore,
//   } = useSelector((s) => s.communityFeed);

//   const {communityId:community_id } = useParams();
//   const navigate  = useNavigate();
//   const observer  = useRef(null);
//   const [playingPostId, setPlayingPostId] = useState(null);

//   useEffect(() => {
//     dispatch(clearCommunityFeed());
//     dispatch(
//       fetchCommunityFeed({
//         community_id,
//         last_id: "",    // first page
//       })
//     );
//     window.scrollTo({ top: 0, behavior: "auto" });
//   }, [dispatch,community_id]);



//   const lastCardRef = useCallback(
//     (node) => {
//       if (loading) return;
//       if (observer.current) observer.current.disconnect();

//       observer.current = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting && hasMore && posts.length) {
//           const last_id = posts.at(-1)._id;
//           dispatch(
//             fetchCommunityFeed({
//               community_id,
//               last_id,
//             })
//           );
//         }
//       });

//       if (node) observer.current.observe(node);
//     },
//     [hasMore,dispatch, community_id]
//   );


//   const togglePlay = (id) =>
//     setPlayingPostId((prev) => (prev === id ? null : id));

//   const handleLike = (idx) =>
//     dispatch(updatePostLike  ({ post_id: posts[idx].news._id }));

//   const handleDislike = (idx) =>
//     dispatch(updatePostDislike({ post_id: posts[idx]._id      }));

//   const hashTagTab = (id) => {
//     navigate(`/tag/${id}`);
//     dispatch(setSelectedTab({ id: "", label: "Common" }));
//   };


//   if (!loading && posts.length === 0) return <NotFound />;

//   return (
//     <div className="max-w-4xl mx-auto md:px-2 px-0 space-y-6">
//       {posts.map((item, idx) => {
//         const isLast = idx === posts.length - 1;
//         const news   = item.news;

//         return (
//           <div
//             key={item._id}
//             ref={isLast ? lastCardRef : null}
//             className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border dark:border-gray-700"
//           >
//             {/* header */}
//             <Header
//               item={item}
//               index={idx}
//               handleBookmarkToggle={() => {/* keep existing code */}}
//             />

//             {/* media */}
//             <ImageWithOverlay item={item} />

//             {/* video / audio row */}
//             <ActionRow
//               togglePlay={togglePlay}
//               playingPostId={playingPostId}
//               label=""
//               item={item}
//             />

//             {/* content */}
//             <div className="px-4 text-gray-700 dark:text-gray-300 text-sm">
//               <ContentWithReadMore text={news?.content} />
//             </div>

//             {/* full‑article button */}
//             <div className="px-4 mt-3 md:mt-1 flex justify-end">
//               <a
//                 href={news.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="font-bold bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-md shadow"
//               >
//                 Full&nbsp;Article
//               </a>
//             </div>

//             {/* tags */}
//             {item.tags?.length > 0 && (
//               <div className="flex flex-wrap gap-2 px-4 py-2">
//                 {item.tags.map((t) => (
//                   <span
//                     key={t._id}
//                     className="text-blue-600 text-sm font-medium cursor-pointer"
//                     onClick={() => hashTagTab(t._id)}
//                   >
//                     {t.name}
//                   </span>
//                 ))}
//               </div>
//             )}

//             {/* footer */}
//             <Footer
//               item={item}
//               index={idx}
//               isLikedByUser={false}
//               isDislikedByUser={false}
//               handleLike={() => handleLike(idx)}
//               handleDislike={() => handleDislike(idx)}
//             />
//           </div>
//         );
//       })}

//       {loading && <LoadingPosts />}
//     </div>
//   );
// };

// export default Feed;
















import React, {
  useEffect,
  useRef,
  useCallback,
  useState,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import {
  fetchCommunityFeed,
  clearCommunityFeed, 
  setCommunityId 
} from "../../store/CommunityFeedSlice";


import Header           from "../feed/components/Header";
import ImageWithOverlay from "../feed/components/ImageWithOverlay";
import ActionRow        from "../feed/components/ActionRow";
import ContentWithReadMore from "../feed/components/ContentWithReadMore";
import Footer           from "../feed/components/Footer";
import LoadingPosts     from "../feed/components/LoadingPosts";
import NotFound         from "../../Pages/404/NotFound";

const Feed = () => {
  const dispatch = useDispatch();
  const {
    posts,
    loading,
    hasMore,
    communityId: sliceCommunityId,
  } = useSelector((s) => s.communityFeed);

  const {communityId:community_id } = useParams();
  const navigate  = useNavigate();
  const observer  = useRef(null);
  const [playingPostId, setPlayingPostId] = useState(null);

useEffect(() => {
  // If new community selected → reset and fetch fresh
  if (sliceCommunityId !== community_id) {
    dispatch(clearCommunityFeed());
    dispatch(setCommunityId(community_id)); // sets new ID
    dispatch(
      fetchCommunityFeed({
        community_id,
        last_id: "",
      })
    );
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  // If we already have posts for the same community → skip
  else if (!posts.length && !loading) {
    dispatch(
      fetchCommunityFeed({
        community_id,
        last_id: "",
      })
    );
  }
}, [community_id, sliceCommunityId, dispatch, posts.length]);




  const lastCardRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && posts.length) {
          const last_id = posts.at(-1)._id;
          dispatch(
            fetchCommunityFeed({
              community_id,
              last_id,
            })
          );
        }
      });

      if (node) observer.current.observe(node);
    },
    [hasMore,dispatch, community_id]
  );


  const togglePlay = (id) =>
    setPlayingPostId((prev) => (prev === id ? null : id));

  const handleLike = (idx) =>
    dispatch(updatePostLike  ({ post_id: posts[idx].news._id }));

  const handleDislike = (idx) =>
    dispatch(updatePostDislike({ post_id: posts[idx]._id      }));

  const hashTagTab = (id) => {
    navigate(`/tag/${id}`);
    dispatch(setSelectedTab({ id: "", label: "Common" }));
  };


  if (!loading && posts.length === 0) return <NotFound />;

  return (
    <div className="w-full mx-auto md:px-2 px-0 space-y-6">
      {posts.map((item, idx) => {
        const isLast = idx === posts.length - 1;
        const news   = item.news;

        return (
          <div
            key={item._id}
            ref={isLast ? lastCardRef : null}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border dark:border-gray-700"
          >
            {/* header */}
            <Header
              item={item}
              index={idx}
              handleBookmarkToggle={() => {/* keep existing code */}}
            />

            {/* media */}
            <ImageWithOverlay item={item} />

            {/* video / audio row */}
            <ActionRow
              togglePlay={togglePlay}
              playingPostId={playingPostId}
              label=""
              item={item}
            />

            {/* content */}
            <div className="px-4 text-gray-700 dark:text-gray-300 text-sm">
              <ContentWithReadMore text={news?.content} />
            </div>

            {/* full‑article button */}
            <div className="px-4 mt-3 md:mt-1 flex justify-end">
              <a
                href={news.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-md shadow"
              >
                Full&nbsp;Article
              </a>
            </div>

            {/* tags */}
            {item.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 px-4 py-2">
                {item.tags.map((t) => (
                  <span
                    key={t._id}
                    className="text-blue-600 text-sm font-medium cursor-pointer"
                    onClick={() => hashTagTab(t._id)}
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            )}

            {/* footer */}
            <Footer
              item={item}
              index={idx}
              isLikedByUser={false}
              isDislikedByUser={false}
              handleLike={() => handleLike(idx)}
              handleDislike={() => handleDislike(idx)}
            />
          </div>
        );
      })}

      {loading && <LoadingPosts />}
    </div>
  );
};

export default Feed;

