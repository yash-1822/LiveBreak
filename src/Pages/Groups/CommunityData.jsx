import Layout from "../../components/Layouts/Layout";
import Navbar from "../../components/Layouts/Navbar";
import GroupContent from "../../components/Groups/Group";
import SeeAllSuggestions from "../../components/Groups/suggestions/SeeAllSuggestions";
import CommunityInfo from "../../components/Groups/CommunityInfo";

const CommunityData = () => {
  return (
    <>
      <div className="">
        <Navbar />
      </div>
      <Layout>
        <CommunityInfo/>
      </Layout>
    </>
  );
};

export default CommunityData;
