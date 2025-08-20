import Layout from "../../components/Layouts/Layout";
import Navbar from "../../components/Layouts/Navbar";
import SeeAllCommunities from "../../components/Groups/MyCommunities/SeeAllCommunities";

const Communities = () => {
  return (
    <>
      <div className="">
        <Navbar />
      </div>
      <Layout>
        <SeeAllCommunities/>
      </Layout>
    </>
  );
};

export default Communities;
