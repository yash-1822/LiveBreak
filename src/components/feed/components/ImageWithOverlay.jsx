import React from "react";
// import { PostProvider } from "../../../Context/PostContext";

const ImageWithOverlay = ({ item }) => {
  // if (!item?.news?.image_urls?.length) return null;

  return (
    <div className="px-3">
      <div className="relative rounded-xl overflow-hidden">
        <img
          src={item?.news?.image_urls[0]}
          alt="news"
          className="w-full md:h-80 h-60 object-cover"
        />
        <div className="absolute text-center bottom-0 w-full bg-gradient-to-t from-black/90 to-transparent text-white px-4 py-2 md:text-lg text-sm font-bold">
          {item?.news?.title}
        </div>
      </div>
    </div>
  );
};

export default ImageWithOverlay;
