import desktopBgImage from "../assets/home-BG1.webp";
import mobileBgImage from "../assets/mobile-home-BG1.webp";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
//------------------------------------------------------------------------------------------------------

const Home = () => {
  return (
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
      <div className=""></div>
      {/*Content */}
      <div className="relative z-10">
        <Navbar/>
        <Hero/>

      </div>
    </div>
  );
};

export default Home;
