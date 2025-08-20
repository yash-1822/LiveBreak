// import React, { useState, useRef, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react"; // Icon library (or use any SVG)
// import InfiniteScrollPage from "./InfiniteScrollPage";
// import { useDispatch,useSelector } from "react-redux";

// const Feed = () => {
//   const [selectedTab, setSelectedTab] = useState("");
//   const [label,setLabel] = useState("");
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(true);
//   const scrollRef = useRef(null);
//   console.log("seleted tab from feed",selectedTab);

//   const tabs = [
//     { id: "", label: "For You" },
//     { id: "Local", label: "Local" },
//     { id: "62395a0d5016f3991a03d720", label: "Politics" },
//     { id: "624f14e2af98819f80d762c8", label: "International" },
//     { id: "624fd0bbaf98819f80d76d65", label: "Crime" },
//     { id: "624f1b86af98819f80d76432", label: "Health" },
//     { id: "642a97e23071120dd3dd34ba", label: "Technology" },
//     { id: "625a7486708dfd256d3e141c", label: "Business" },
//     { id: "68014ccd957387845f8e2ec6", label: "Economy" },
//     { id: "62395a125016f3991a03d726", label: "Sports" },
//     { id: "62395aa65016f3991a03d72c", label: "Entertainment" },
//     { id: "68014d04957387845f8e2f05", label: "Climate" },
//     { id: "68014cf0957387845f8e2edf", label: "StartUp" },
//     { id: "68014ce6957387845f8e2ed7", label: "Science" },
//     { id: "62395a075016f3991a03d71a", label: "Education" },
//     { id: "68014d10957387845f8e2f15", label: "Food" },
//     { id: "68014d0a957387845f8e2f0d", label: "Travel" },
//     { id: "65c096bead84911ff8a590b5", label: "Jobs" },
//     { id: "68014d4f957387845f8e2f4a", label: "Careers" },
//     { id: "68014d18957387845f8e2f1d", label: "Investigations" },
//     { id: "68014cfe957387845f8e2efd", label: "Opinion" },
//     { id: "68014cf7957387845f8e2ef5", label: "LifeStyle" },
//     { id: "68014cdd957387845f8e2ece", label: "Culture" },
//     { id: "68014d1e957387845f8e2f26", label: "Events" }
//   ];

//   const renderContent = () => {
//     return <p>Selected tab: {selectedTab || "For You"}</p>;
//   };

//   const setTab = (tab) =>{
//     setSelectedTab(tab.id);
//     setLabel(tab.label == "For You" ? "Common" : tab.label);
//   } 

//   const checkScrollButtons = () => {
//     const el = scrollRef.current;
//     if (el) {
//       setCanScrollLeft(el.scrollLeft > 0);
//       setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
//     }
//   };

//   const scrollLeft = () => {
//     scrollRef.current.scrollBy({ left: -200, behavior: "smooth" });
//   };

//   const scrollRight = () => {
//     scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });
//   };

//   useEffect(() => {
//     const scrollContainer = scrollRef.current;
//     if (!scrollContainer) return;

//     checkScrollButtons();
//     scrollContainer.addEventListener("scroll", checkScrollButtons);

//     return () => scrollContainer.removeEventListener("scroll", checkScrollButtons);
//   }, []);

//   return (
//     <div className="relative w-full md:max-w-7xl mx-auto container min-h-screen flex gap-4 dark:text-[#1189F6]">
//       <div className="flex flex-col  items-center bg-white dark:bg-gray-900 py-3 rounded-lg shadow-lg w-full max-w-4xl mx-auto sm:border dark:border-gray-700">
//         {/* Scrollable Tabs with Arrows */}
//         <div className="relative w-full mt-8 md:mt-0">

//           {/* Left Arrow */}
//           <button
//             onClick={scrollLeft}
//             disabled={!canScrollLeft}
//             className={`absolute left-0 top-0 bottom-2 z-10  bg-white  ${
//               !canScrollLeft ? "opacity-30  text-white" : "text-blue-400"
//             }`}
//           >
//             <ChevronLeft size={28} />
//           </button>

//           {/* Scrollable Tabs */}
//           <div
//             ref={scrollRef}
//             className="flex gap-3 space-x-4 overflow-x-auto scrollbar-hide md:px-8 px-4"
//           >
//             {tabs.map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => setTab(tab)}
//                 className={`font-semibold rounded-md whitespace-nowrap ${
//                   selectedTab === tab.id
//                     ? "text-blue-500 border-b-2 border-blue-500"
//                     : "text-gray-500 hover:text-blue-500"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </div>


//             <button
//             onClick={scrollRight}
//             disabled={!canScrollRight}
//             className={`absolute right-0 top-0 bottom-2 z-10  bg-white  ${
//               !canScrollRight ? "opacity-30  text-white" : "text-blue-400"
//             }`}
//           >
//             <ChevronRight size={28} />
//           </button>
//         </div>


//         {/* Dynamic content below */}
//         <div className="mt-4 text-lg w-full h-full overflow-y-scroll">
//           <InfiniteScrollPage selectedTab={selectedTab} label={label}/>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Feed;






// import React, { useState, useRef, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react"; // Icon library (or use any SVG)
// import InfiniteScrollPage from "./InfiniteScrollPage";
// import { useDispatch,useSelector } from "react-redux";
// import { setSelectedTab } from "../../store/feedSlice";
// import { useLocation } from "react-router-dom";

// const Feed = () => {

//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(true);
//   const scrollRef = useRef(null);
//   const { id, label } = useSelector((state) => state.feed.selectedTab);
//   const dispatch = useDispatch();


//   const tabs = [
//     { id: "", label: "For You" },
//     { id: "Local", label: "Local" },
//     { id: "62395a0d5016f3991a03d720", label: "Politics" },
//     { id: "624f14e2af98819f80d762c8", label: "International" },
//     { id: "624fd0bbaf98819f80d76d65", label: "Crime" },
//     { id: "624f1b86af98819f80d76432", label: "Health" },
//     { id: "642a97e23071120dd3dd34ba", label: "Technology" },
//     { id: "625a7486708dfd256d3e141c", label: "Business" },
//     { id: "68014ccd957387845f8e2ec6", label: "Economy" },
//     { id: "62395a125016f3991a03d726", label: "Sports" },
//     { id: "62395aa65016f3991a03d72c", label: "Entertainment" },
//     { id: "68014d04957387845f8e2f05", label: "Climate" },
//     { id: "68014cf0957387845f8e2edf", label: "StartUp" },
//     { id: "68014ce6957387845f8e2ed7", label: "Science" },
//     { id: "62395a075016f3991a03d71a", label: "Education" },
//     { id: "68014d10957387845f8e2f15", label: "Food" },
//     { id: "68014d0a957387845f8e2f0d", label: "Travel" },
//     { id: "65c096bead84911ff8a590b5", label: "Jobs" },
//     { id: "68014d4f957387845f8e2f4a", label: "Careers" },
//     { id: "68014d18957387845f8e2f1d", label: "Investigations" },
//     { id: "68014cfe957387845f8e2efd", label: "Opinion" },
//     { id: "68014cf7957387845f8e2ef5", label: "LifeStyle" },
//     { id: "68014cdd957387845f8e2ece", label: "Culture" },
//     { id: "68014d1e957387845f8e2f26", label: "Events" }
//   ];



//   const setTab = (tab) =>{
//   const resolvedLabel = tab.id === "" ? "Common" : tab.label;

//   dispatch(setSelectedTab({
//     id: tab.id,
//     label: resolvedLabel
//   }));
//   } 

//   const checkScrollButtons = () => {
//     const el = scrollRef.current;
//     if (el) {
//       setCanScrollLeft(el.scrollLeft > 0);
//       setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
//     }
//   };

//   const scrollLeft = () => {
//     scrollRef.current.scrollBy({ left: -200, behavior: "smooth" });
//   };

//   const scrollRight = () => {
//     scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });
//   };

//   useEffect(() => {
//     const scrollContainer = scrollRef.current;
//     if (!scrollContainer) return;

//     checkScrollButtons();
//     scrollContainer.addEventListener("scroll", checkScrollButtons);

//     return () => scrollContainer.removeEventListener("scroll", checkScrollButtons);
//   }, []);

//   return (
//     <div className="relative w-full md:max-w-7xl mx-auto container min-h-screen flex gap-4 dark:text-[#1189F6]">
//       <div className="flex flex-col  items-center bg-white dark:bg-gray-900 py-3 rounded-lg shadow-lg w-full max-w-4xl mx-auto sm:border dark:border-gray-700">
//         {/* Scrollable Tabs with Arrows */}
//         <div className="relative w-full mt-8 md:mt-0">

//           {/* Left Arrow */}
//           <button
//             onClick={scrollLeft}
//             disabled={!canScrollLeft}
//             className={`absolute left-0 top-0 bottom-2 z-10  bg-white  ${
//               !canScrollLeft ? "opacity-30  text-white" : "text-blue-400"
//             }`}
//           >
//             <ChevronLeft size={28} />
//           </button>

//           {/* Scrollable Tabs */}
//           <div
//             ref={scrollRef}
//             className="flex gap-3 space-x-4 overflow-x-auto scrollbar-hide md:px-8 px-4"
//           >
//             {tabs.map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => setTab(tab)}
//                 className={`font-semibold rounded-md whitespace-nowrap ${
//                   id === tab.id
//                     ? "text-blue-500 border-b-2 border-blue-500"
//                     : "text-gray-500 hover:text-blue-500"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </div>


//             <button
//             onClick={scrollRight}
//             disabled={!canScrollRight}
//             className={`absolute right-0 top-0 bottom-2 z-10  bg-white  ${
//               !canScrollRight ? "opacity-30  text-white" : "text-blue-400"
//             }`}
//           >
//             <ChevronRight size={28} />
//           </button>
//         </div>


//         {/* Dynamic content below */}
//         <div className="mt-4 text-lg w-full h-full overflow-y-scroll">
//           <InfiniteScrollPage/>
//         </div>


//       </div>
//     </div>
//   );
// };

// export default Feed;







import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // Icon library (or use any SVG)
import InfiniteScrollPage from "./InfiniteScrollPage";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedTab } from "../../store/feedSlice";
import { useLocation } from "react-router-dom";
import TagData from "./TagData";
import BookmarksData from "./BookmarksData";
import VideoclipsData from "./VideoclipsData";

const Feed = () => {


  const location = useLocation()
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef(null);
  const { id, label } = useSelector((state) => state.feed.selectedTab);
  const dispatch = useDispatch();


  console.log("id from feedpage is:",id);

  const getContentComponent = () => {
    
  const path = location.pathname;
  switch (true) {
    case path === "/bookmarks":
      return <BookmarksData/>
    case path.startsWith("/tag"):
      return <TagData />;
    case path.startsWith("/videoclips"):
      return <VideoclipsData/>  
    default:
      return <InfiniteScrollPage />;
  }
};



  const tabs = [
    { id: "", label: "For You" },
    { id: "Local", label: "Local" },
    { id: "62395a0d5016f3991a03d720", label: "Politics" },
    { id: "624f14e2af98819f80d762c8", label: "International" },
    { id: "624fd0bbaf98819f80d76d65", label: "Crime" },
    { id: "624f1b86af98819f80d76432", label: "Health" },
    { id: "642a97e23071120dd3dd34ba", label: "Technology" },
    { id: "625a7486708dfd256d3e141c", label: "Business" },
    { id: "68014ccd957387845f8e2ec6", label: "Economy" },
    { id: "62395a125016f3991a03d726", label: "Sports" },
    { id: "62395aa65016f3991a03d72c", label: "Entertainment" },
    { id: "68014d04957387845f8e2f05", label: "Climate" },
    { id: "68014cf0957387845f8e2edf", label: "StartUp" },
    { id: "68014ce6957387845f8e2ed7", label: "Science" },
    { id: "62395a075016f3991a03d71a", label: "Education" },
    { id: "68014d10957387845f8e2f15", label: "Food" },
    { id: "68014d0a957387845f8e2f0d", label: "Travel" },
    { id: "65c096bead84911ff8a590b5", label: "Jobs" },
    { id: "68014d4f957387845f8e2f4a", label: "Careers" },
    { id: "68014d18957387845f8e2f1d", label: "Investigations" },
    { id: "68014cfe957387845f8e2efd", label: "Opinion" },
    { id: "68014cf7957387845f8e2ef5", label: "LifeStyle" },
    { id: "68014cdd957387845f8e2ece", label: "Culture" },
    { id: "68014d1e957387845f8e2f26", label: "Events" }
  ];



  const setTab = (tab) => {
    const resolvedLabel = tab.id === "" ? "Common" : tab.label;

    dispatch(setSelectedTab({
      id: tab.id,
      label: resolvedLabel
    }));
  }

  const checkScrollButtons = () => {
    const el = scrollRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    }
  };

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  // useEffect(() => {
  //   dispatch(setSelectedTab({
  //     id: "",
  //     label: "Common"
  //   }));
  // },[])

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    checkScrollButtons();
    scrollContainer.addEventListener("scroll", checkScrollButtons);

    return () => scrollContainer.removeEventListener("scroll", checkScrollButtons);
  }, []);

  return (
    <div className="relative w-full md:max-w-7xl mx-auto container min-h-screen flex gap-4 dark:text-[#1189F6]">
      <div className="flex flex-col  items-center bg-white dark:bg-gray-900 py-3 rounded-lg shadow-lg w-full max-w-4xl mx-auto sm:border dark:border-gray-700">
        {/* Scrollable Tabs with Arrows */}
        <div className="relative w-full mt-8 md:mt-0">

          {/* Left Arrow */}
          <button
            onClick={scrollLeft}
            disabled={!canScrollLeft}
            className={`absolute left-0 top-0 bottom-2 z-10  bg-white  ${!canScrollLeft ? "opacity-30  text-white" : "text-blue-400"
              }`}
          >
            <ChevronLeft size={28} />
          </button>

          {/* Scrollable Tabs */}
          <div
            ref={scrollRef}
            className="flex gap-3 space-x-4 overflow-x-auto scrollbar-hide md:px-8 px-4"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setTab(tab)}
                className={`font-semibold rounded-md whitespace-nowrap ${id === tab.id
                    ? "text-blue-500 border-b-2 border-blue-500"
                    : "text-gray-500 hover:text-blue-500"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>


          <button
            onClick={scrollRight}
            disabled={!canScrollRight}
            className={`absolute right-0 top-0 bottom-2 z-10  bg-white  ${!canScrollRight ? "opacity-30  text-white" : "text-blue-400"
              }`}
          >
            <ChevronRight size={28} />
          </button>
        </div>



        <div className="mt-4 text-lg w-full h-full overflow-y-scroll">
          {/* {location.pathname.startsWith("/tag") ? (
            <TagData />
          ) : (
            <InfiniteScrollPage />
          )} */}
          
          {getContentComponent()}
        </div>

      </div>
    </div>
  );
};

export default Feed;
