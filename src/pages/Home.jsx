import desktopBgImage from "../assets/home-BG1.webp";
import mobileBgImage from "../assets/mobile-home-BG1.webp";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BgImageHome from "../assets/bgImage-home.webp";
import BgImageHomeMobile from "../assets/background-BG-home-mobile.webp";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <section className="relative">
      {/* Header section - ab min-h-screen NAHI hai, content jitni height legi */}
      <div className="relative">
        {/* Mobile Background */}
        <div
          className="absolute inset-0 bg-cover bg-center md:hidden"
          style={{ backgroundImage: `url(${mobileBgImage})` }}
        ></div>
        {/* Desktop Background */}
        <div
          className="absolute inset-0 bg-cover bg-center hidden md:block"
          style={{ backgroundImage: `url(${desktopBgImage})` }}
        ></div>

        {/* Content */}
        <div className="relative z-10 pb-10 md:pb-16">
          <Navbar />
          <Hero />
        </div>
      </div>

      {/* Recommendations section */}
      <div className="relative">
        {/* Mobile Background */}
        <div
          className="absolute inset-0 bg-cover bg-center md:hidden"
          style={{ backgroundImage: `url(${BgImageHomeMobile})` }}
        ></div>
        {/* Desktop Background */}
        <div
          className="absolute inset-0 bg-cover bg-center hidden md:block"
          style={{ backgroundImage: `url(${BgImageHome})` }}
        ></div>

        {/* Content */}
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </section>
  );
};

export default Home;
