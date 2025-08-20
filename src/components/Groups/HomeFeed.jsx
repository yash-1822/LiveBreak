// src/components/Feed/HomeFeed.jsx
import React, {
  useEffect,
  useRef,
  useCallback,
  useState,
} from "react";
import axios from "axios";

import Header from "../feed/components/Header";
import ImageWithOverlay from "../feed/components/ImageWithOverlay";
import ActionRow from "../feed/components/ActionRow";
import ContentWithReadMore from "../feed/components/ContentWithReadMore";
import Footer from "../feed/components/Footer";
import LoadingPosts from "../feed/components/LoadingPosts";
import NotFound from "../../Pages/404/NotFound";


const COMMUNITY_FEED_URL =
  "https://api.meebuddy.com/app/v5/news/community/feed";

const NEWS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NTAwNjkwMDEsImV4cCI6MTc4MTYwNTAwMX0.6yNnzKOxNbc-SQi8VmjnfbDR-pWRmo6dthc8EPDBN0o"

const HomeFeed = () => {

  const [posts,   setPosts]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [playingPostId, setPlayingPostId] = useState(null);
  const observer = useRef(null);

  const fetchGlobalFeed = async (last_id = "") => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const { data } = await axios.post(
        COMMUNITY_FEED_URL,
        { last_id, country: "IN", version: "new" },
        { headers: { "x-news-token": NEWS_TOKEN } }
      );

      const newPosts = data?.data ?? [];
      setPosts((prev) => [...prev, ...newPosts]);
      setHasMore(newPosts.length > 0);
    } catch (err) {
      console.error("Global feed error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!posts.length) fetchGlobalFeed();       // last_id = ""
  }, [posts.length]);

  const lastCardRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && posts.length) {
          const last_id = posts.at(-1)._id;
          fetchGlobalFeed(last_id);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore, posts]
  );

 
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
            <Header item={item} index={idx} />

            <ImageWithOverlay item={item} />

            <ActionRow
              togglePlay={(id) =>
                setPlayingPostId((prev) => (prev === id ? null : id))
              }
              playingPostId={playingPostId}
              label=""
              item={item}
            />

            <div className="px-4 text-gray-700 dark:text-gray-300 text-sm">
              <ContentWithReadMore text={news?.content} />
            </div>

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

            {item.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 px-4 py-2">
                {item.tags.map((t) => (
                  <span
                    key={t._id}
                    className="text-blue-600 text-sm font-medium cursor-pointer"
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            )}

            <Footer item={item} index={idx} />
          </div>
        );
      })}

      {loading && <LoadingPosts />}
    </div>
  );
};

export default HomeFeed;
