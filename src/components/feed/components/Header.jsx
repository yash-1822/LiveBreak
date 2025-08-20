import React from "react";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import getTimeAgo from "../../../utils/getTimeAgo";

const Header = ({ item,index,handleBookmarkToggle }) => {

  const userId = "683ed9155713379ae046fc75";
  console.log("item is:",item)

  return (

    <div className="flex justify-between items-center md:p-4 p-3">
      <div className="flex items-center space-x-3">
        <img
          src={item?.community?.icon}
          alt="icon"
          className="md:w-10 md:h-10 h-8 w-8  rounded-full object-cover border"
        />
        <div>
          <p className="text-sm font-semibold text-gray-800 dark:text-white">{item?.community?.name}</p>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">{item?.posted_by?.name}</p>
        </div>
        <p className="text-[10px] font-semibold -mt-3 -ms-2 text-gray-500 dark:text-white">
          {getTimeAgo(item?.createdAt, true)}
        </p>
      </div>

      {/* Bookmark Icon */}
      <button onClick={() => handleBookmarkToggle(item._id, index)}>
        {item?.news?.marked_users?.includes(userId) ? (
          <BsBookmarkFill size={20} className="text-blue-600" />
        ) : (
          <BsBookmark size={20} className="text-gray-500" />
        )}
      </button>
    </div>
  );
};

export default Header;
