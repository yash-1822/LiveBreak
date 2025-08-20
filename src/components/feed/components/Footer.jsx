// src/components/PostFooter.jsx
import React, { forwardRef } from "react";
import { FiEye } from "react-icons/fi";
import { BiLike, BiDislike, BiSolidLike, BiSolidDislike } from "react-icons/bi";
import { FaShareAlt } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { CiMenuKebab } from "react-icons/ci";
import MenuOptions from "./MenuOptions";
import { useDispatch, useSelector } from "react-redux";
import { setModelOpen } from "../../../store/feedSlice";

const Footer = forwardRef(({ item,data, index, isLikedByUser, isDislikedByUser, handleLike, handleDislike }, ref) => {
  const dispatch = useDispatch();
  const openedCardId = useSelector((state) => state.feed.modelOpen);

  return (
    <div className="flex justify-between items-center px-4 py-3 border-t border-gray-200 dark:border-gray-700 text-sm">
      <div className="flex gap-3 md:space-x-3 items-center text-gray-600 dark:text-gray-300">
        <div className="flex gap-1 justify-center items-center">
          <FiEye className="w-4 h-4" />
          <span className="font-bold text-xs ">{item?.views || 0}</span>
        </div>


        <button onClick={() => handleLike(index)} className="flex items-center gap-1">
          {isLikedByUser ? (
            <BiSolidLike className="text-blue-600" md:size={22} size={19} />
          ) : (
            <BiLike className="text-gray-600" md:size={22} size={19}/>
          )}

        </button>


        <button onClick={() => handleDislike(index)} className="">
          {isDislikedByUser ? (
            <BiSolidDislike className="text-red-600" md:size={22} size={19} />
          ) : (
            <BiDislike className="text-gray-600" md:size={22} size={19} />
          )}

        </button>


        <span><FaMessage className="w-4 h-4 text-blue-500" /></span>
      </div>
      <div className="flex items-center md:space-x-4 gap-3 text-gray-500 dark:text-gray-400 relative">
        <button
          onClick={() =>
            window.open(
              `https://wa.me/?text=${encodeURIComponent(item?.news?.title + " - " + item?.news?.link)}`,
              "_blank"
            )
          }
          className=""
        >
          {/* <FaWhatsapp /> */}
          <img src="https://img.icons8.com/color/24/whatsapp--v1.png" alt="WhatsApp" className="w-6 h-6 cursor-pointer" />
        </button>

        {/* Share Button */}
        <div className="relative z-50 mt-1">
          <button onClick={() => dispatch(setModelOpen(item._id + "_share"))} className="focus:outline-none">
            <span className="text-lg text-blue-800"> <FaShareAlt /> </span>
          </button>
          {openedCardId === item._id + "_share" &&
            <MenuOptions ref={ref} type="share" data={item} />
          }
        </div>

        {/* 3-dot Menu */}
        <div className="relative  mt-1">
          <button onClick={() => dispatch(setModelOpen(item._id + "_menu"))} className="focus:outline-none">
            <span className="text-lg text-blue-800"><CiMenuKebab /></span>
          </button>
          {openedCardId === item._id + "_menu" &&
            <MenuOptions ref={ref} type="menu" />
          }
        </div>

      </div>
    </div>
  );
});

export default Footer;
