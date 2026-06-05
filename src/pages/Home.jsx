import desktopBgImage from "../assets/home-BG1.webp";
import mobileBgImage from "../assets/mobile-home-BG1.webp";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import RecommendationSection from "../sections/RecommendationSection";
import BgImageHome from "../assets/bgImage-home.webp";
import BgImageHomeMobile from "../assets/background-BG-home-mobile.webp";
import Divider from "../components/Divider";
import TrendingSection from "../sections/TrendingSection";
import NewsSection from "../sections/NewsSection";
import Footer from "../components/Footer";

//------------------------------------------------------------------------------------------------------

const Home = () => {
  return (
    <section className="relative min-h-screen">
      {/* Header section */}
      <div className="relative min-h-screen">
        {/*Modile Background*/}
        <div
          className="absolute inset-0 bg-cover bg-center md:hidden"
          style={{ backgroundImage: `url(${mobileBgImage})` }}
        ></div>
        {/*Desktop Background */}
        <div
          className="absolute inset-0 bg-cover bg-center hidden md:block"
          style={{ backgroundImage: `url(${desktopBgImage})` }}
        ></div>
        {/*Overlay  */}
        {/* <div className="absolute inset-0 bg-black/10 bg-opacity-50/10"></div> */}
        {/*Content */}
        <div className="relative z-10">
          <Navbar />
          <Hero />
        </div>
      </div>

      {/* Divider */}
      <Divider />

      {/* Recommendations section */}
      <div className="relative z-10 ">
        {/*Modile Background*/}
        <div
          className="absolute inset-0 bg-cover bg-center md:hidden"
          style={{ backgroundImage: `url(${BgImageHomeMobile})` }}
        ></div>
        {/*Desktop Background */}
        <div
          className="absolute inset-0 bg-cover bg-center hidden md:block"
          style={{ backgroundImage: `url(${BgImageHome})` }}
        ></div>
        {/* content */}
        <div className="relative z-10">
          <RecommendationSection />
          <TrendingSection />
          <NewsSection />
          <Footer />
        </div>
      </div>
    </section>
  );
};

export default Home;
