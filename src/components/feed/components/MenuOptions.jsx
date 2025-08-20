import React from "react";
import { useDispatch } from "react-redux";
import { setModelOpen } from "../../../store/feedSlice";
import { FaFlag, FaLink, FaShareSquare, FaWhatsapp, FaFacebookF, FaTwitter } from "react-icons/fa";
import { MdBlock, MdClose } from "react-icons/md";
import { useState } from "react";

const MenuOptions = ({ type, ref, data }) => {
    const dispatch = useDispatch();
    const [copied, setCopied] = useState(false);

    console.log("data is", data);

    const copyToClipboard = (id) => {
        navigator.clipboard.writeText(`https://livebreak.co/post/${id}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
    };




    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-gray-600 bg-opacity-50">

            {copied && (
                <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-2 rounded shadow-lg transition duration-300 z-[9999]">
                    URL copied to clipboard
                </div>
            )}

            <div
                ref={ref}
                className="w-full max-w-md bg-white dark:bg-gray-900  md:pb-8 rounded-t-xl shadow-xl p-6 relative"
            >
                {/* Close Button */}
                <button
                    onClick={() => dispatch(setModelOpen(false))}
                    className="absolute top-3 right-3 text-gray-600 dark:text-gray-300 text-2xl font-bold hover:text-red-500"
                    aria-label="Close"
                >
                    <MdClose />
                </button>

                {/* Conditional Rendering */}
                {type === "share" ? (
                    <>
                        {/* Share Title */}
                        <h2 className="text-lg flex gap-2 items-center font-semibold text-blue-600 mb-4"><span className="text-blue-400 text-lg"><FaShareSquare /></span> Share</h2>

                        {/* Copy Link Section */}
                        <div className="mb-6">
                            <p className="text-sm font-semibold text-gray-700 dark:text-white mb-1">
                                Share via link
                            </p>
                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    readOnly
                                    value={`https://livebreak.co/post/${data._id}`}
                                    className="flex-1 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 border border-gray-300 rounded"
                                />
                                <button
                                    onClick={() => copyToClipboard(data?._id)}
                                    className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                                >
                                    COPY
                                </button>
                            </div>
                        </div>

                        {/* Share Buttons */}
                        <div className="space-y-3">
                            <button
                                onClick={() =>
                                    window.open(
                                        `https://wa.me/?text=${encodeURIComponent(data.news?.title + " - " + data.news?.link)}`,
                                        "_blank"
                                    )
                                }
                                className="w-full flex items-center justify-center gap-2 py-2 rounded bg-green-500 text-white font-semibold hover:bg-green-600"
                            >
                                <FaWhatsapp /> WhatsApp
                            </button>

                            <button
                                onClick={() =>
                                    window.open(
                                        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(data.news?.title + " - " + data.news?.link)}`,
                                        "_blank"
                                    )
                                }
                                className="w-full flex items-center justify-center gap-2 py-2 rounded bg-blue-800 text-white font-semibold hover:bg-blue-900"
                            >
                                <FaFacebookF /> Facebook
                            </button>

                            <button
                                onClick={() =>
                                    window.open(
                                        `https://twitter.com/intent/tweet?url=${encodeURIComponent(data.news?.title + " - " + data.news?.link)}&text=${encodeURIComponent("Check out this post!")}`,
                                        "_blank"
                                    )
                                }
                                className="w-full flex items-center justify-center gap-2 py-2 rounded bg-sky-500 text-white font-semibold hover:bg-sky-600"
                            >
                                <FaTwitter /> Twitter
                            </button>

                        </div>
                    </>
                ) : (
                    <>
                        {/* Menu Options */}
                        <div className="space-y-5 mt-4">
                            <div className="flex items-center gap-3 cursor-pointer hover:text-blue-600">
                                <span className="text-red-600 text-md"><FaFlag /></span>
                                <div>
                                    <div className="font-medium text-black">Report Story</div>
                                    <div className="text-xs text-blue-500">Help us improve better</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 cursor-pointer hover:text-purple-600">
                                <span className="text-black text-lg"><FaLink /></span>
                                <div>
                                    <div className="font-medium text-black">Copy Post link</div>
                                    <div className="text-xs text-blue-500">copy post to share with others</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 cursor-pointer hover:text-pink-600">
                                <span className="text-blue-400 text-lg"><FaShareSquare /></span>
                                <div>
                                    <div className="font-medium text-black">Share</div>
                                    <div className="text-xs text-blue-500">let your friends know about this post</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 cursor-pointer hover:text-red-600">
                                <span className="text-red-600 text-lg"><MdBlock /></span>
                                <div>
                                    <div className="font-medium text-black">Block</div>
                                    <div className="text-xs text-blue-500">Post is hidden if you are not interested</div>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default MenuOptions;
