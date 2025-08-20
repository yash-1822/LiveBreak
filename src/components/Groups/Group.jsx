import { useState } from "react";
import Slider from "./suggestions/Slider";
import { Link } from "react-router-dom";
import Drawer from '../shadcnui/Drawer'
import { useSelector } from "react-redux";
import { SiWhatsapp } from "react-icons/si";
import { FaRegShareFromSquare } from "react-icons/fa6";
import MyCommunities from "./MyCommunities/MyCommunities";
import Feed from "./Feed";
import HomeFeed from "./HomeFeed";
const Group = () => {
  const user = useSelector((state) => state.user);
  const token = useSelector((state) => state.auth.token);
  console.log("user token is:", token);
  const [isCreate, setIsCreate] = useState(false);


  const handleWhatsAppShare = () => {
  const phone = "916304917180";
  const message = encodeURIComponent("I want to create Gugla Group in the app");
  const url = `https://api.whatsapp.com/send/?phone=${phone}&text=${message}&type=phone_number&app_absent=0`;
  window.open(url, "_blank");
};



  return (
    <div className="relative w-full  md:max-w-7xl mx-auto container h-auto flex gap-4 dark:text-[#1189F6]">
      <div className="flex flex-col items-center bg-white  dark:bg-gray-900 p-4 rounded-lg shadow-lg w-full max-w-4xl mx-auto sm:border dark:border-gray-700">
        <div className="mt-7 md:mt-0  bg-blue-500 w-[90%] rounded-lg  flex justify-center items-center text-white">
          <button className="py-1 px-4  font-semibold text-lg " onClick={() => setIsCreate(true)}>Create your own Group</button>
          {
            isCreate && (
              <Drawer open={isCreate}
                onOpenChange={setIsCreate}
                title="Contact us for creating communities.">
                <div className="flex flex-col gap-2 p-4">

                  <div className="flex flex-col gap-4 mt-6 ">
                    <div className="flex flex-row justify-around items-center">
                      <div className="flex flex-row items-center gap-4">
                        <SiWhatsapp className="text-green-600" />
                        Whats app
                      </div>
                      <div onClick={handleWhatsAppShare} className="cursor-pointer">
                        <FaRegShareFromSquare />
                      </div>
                    </div>
                    <div className="text-black text-xs md:text-sm  text-center mt-5">
                      At the moment we are only allowing Political parties and Educational Institutes.
                    </div>

                  </div>

                </div>

              </Drawer>
            )
          }
        </div>

        {
          token && (
            <div className="mt-4 w-full">
              <MyCommunities />
            </div>
          )

        }


        <div className="mt-6 w-full">
          <Slider />
        </div>


        <div className="flex flex-col mt-6 w-full">
          <div className="md:text-lg text-md font-semibold   text-blue-800">Your Feed</div>
          <div className="border-b border-2 border-blue-500 w-10  mb-3"></div>
          {
            !user?.user && (
              <div className="flex justify-center gap-6 items-center flex-col">
                <div className="text-gray-500">Signin to see your feed.</div>
                <Link to='/signin'><button className="flex rounded-lg bg-blue-600 text-white px-4 py-1 ">Signin</button></Link>
              </div>
            )
          }
              <HomeFeed/>
        </div>
      </div>
    </div>
  );
};

export default Group;
