import Layout from "../../components/Layouts/Layout";
import Navbar from "../../components/Layouts/Navbar";
import SeeAllSuggestions from "../../components/Groups/suggestions/SeeAllSuggestions";

const Suggestions = () => {
  return (
    <>
      <div className="">
        <Navbar />
      </div>
      <Layout>
        <SeeAllSuggestions/>
      </Layout>
    </>
  );
};

export default Suggestions;
