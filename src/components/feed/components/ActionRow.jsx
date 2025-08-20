import React from "react";
import { MdOutlineArticle } from "react-icons/md";

const ActionRow = ({ togglePlay, playingPostId, label, item }) => {


  return (
    <div className="flex justify-between items-center p-4">
      <style>
        {`
                    @keyframes wave {
                      0% { transform: translateX(0); }
                      100% { transform: translateX(-40%); }
                    }
                    .wave-motion {
                      animation: wave 2s linear infinite;
                    }
                `}
      </style>

      <div className="relative flex items-center justify-center">



        <button
          onClick={() => togglePlay(item?.news?._id)}
          className={`relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border-2 ${playingPostId === item?.news?._id ? 'border-blue-500' : 'border-blue-500'
            } text-blue-600 bg-white overflow-hidden`}
        >
          {playingPostId === item?.news._id && (
            <div className="absolute inset-0 z-0 flex items-center justify-center">
              <svg
                className="w-[200%] h-1/2 wave-motion opacity-60 text-blue-400"
                viewBox="0 0 100 20"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 10 Q 10 0, 20 10 T 40 10 T 60 10 T 80 10 T 100 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>
            </div>
          )}
          <div className="relative z-10">
            {playingPostId === item?.news._id ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5 md:w-6 md:h-6"
              >
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 md:w-7 md:h-7"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </div>
        </button>
      </div>


      <div className="flex space-x-2">
        <button className="flex items-center bg-red-600 px-3 py-2  dark:bg-gray-700 rounded-full text-xs md:text-sm font-bold  dark:text-white text-white">
          {label ? label : "Common"}
        </button>
        <button className="flex items-center px-3 py-2 bg-blue-500 dark:bg-gray-700 rounded-full text-xs md:text-sm font-bold  dark:text-white text-white">
          <MdOutlineArticle className="mr-1" /> Similar Articles
        </button>
      </div>
    </div>
  );
};

export default ActionRow;
