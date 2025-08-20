import React, { useRef, useState, useEffect } from "react";

const ContentWithReadMore = ({ text }) => {
  const contentRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTruncatable, setIsTruncatable] = useState(false);
  const [maxHeight, setMaxHeight] = useState(0);

  const collapsedLines = 5.5;
  const lineHeight = 24; // 1.5rem
  const collapsedHeight = collapsedLines * lineHeight;

  useEffect(() => {
    const el = contentRef.current;
    if (el.scrollHeight > collapsedHeight) {
      setIsTruncatable(true);
      setMaxHeight(el.scrollHeight);
    }
  }, [text]);

  return (
    <div className="relative text-gray-900 dark:text-gray-200 text-base leading-relaxed">
      <div
        ref={contentRef}
        className="transition-[max-height] duration-500 ease-in-out overflow-hidden"
        style={{
          maxHeight: isExpanded ? `${maxHeight}px` : `${collapsedHeight}px`,
        }}
      >
        {text}
      </div>

      {!isExpanded && isTruncatable && (
        <div className="absolute bottom-8 left-0 w-full h-20 bg-gradient-to-t from-white dark:from-gray-900 to-transparent pointer-events-none z-10" />
      )}

      {isTruncatable && (
        <div className="text-center mt-2 z-20 relative">
          <button
            onClick={() => setIsExpanded(prev => !prev)}
            className={`px-4 py-1 rounded-full shadow text-sm transition-all duration-300 ${
              isExpanded
                ? "bg-red-500 hover:bg-red-600"
                : "bg-blue-500 hover:bg-blue-600"
            } text-white`}
          >
            {isExpanded ? "Read Less" : "Read More"}
          </button>
        </div>
      )}
    </div>
  );
};

export default ContentWithReadMore;
