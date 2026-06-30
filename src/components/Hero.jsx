import Button from "./Button";
import Input from "./Input";
import { IoIosSearch } from "react-icons/io";
import HomeCard from "./HomeCard";
import pyqIcon from "../assets/iconCollage.webp";
import praticeIcon from "../assets/pratice-question.webp";
import eductionIcon from "../assets/eduction.webp";
import { useNavigate } from "react-router-dom";

//----------------------------------------------------------------------------------------------------------------------------------------

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="flex flex-col items-center text-center">
      <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight md:mt-10">
        Find & Pratice
        <br />
        <span className="text-orange-400">Exam Papers & PYQs</span>
      </h1>
      <p className="hidden md:block  mt-4 text-gray-200 text-xl">
        Previous Year Papers for Collage & Competitive Exams
      </p>

      {/*Buttons  */}
      <div className="flex flex-col md:flex-row gap-7 mt-6 ">
        <Button
          onClick={() => navigate("/pyq")}
          text="Explore PYQs"
          className="hidden md:block px-8 bg-blue-600/80 hover:bg-blue-700 border border-blue-700/30"
        />
        <Button
          onClick={() => navigate("/exams")}
          text="Start Pratice"
          className="px-3 py-2 md:py-3 text-sm md:px-8 bg-orange-500/80 hover:bg-orange-600 border border-orange-700/30"
        />
      </div>
      {/*Search Bar */}
      <div className="relative w-full max-w-xl mt-40 px-4 md:px-0">
        <IoIosSearch className="absolute left-7 md:left-3 top-1/2 -translate-y-1/2 text-gray-600 text-xl z-10" />
        <Input
          type="text"
          name="searchBar"
          placeholder="Search PYQs, Exams..."
          className=" w-full h-12 rounded-2xl
      bg-white/20 backdrop-blur-md
      border border-r-gray-500/50 hover:border-gray-700/80 focus:border-gray-600/70
      text-black/70 placeholder:text-gray-400 font-medium text-sm
      outline-none pl-10 pr-4
      shadow-xl transition-all duration-200"
        />
      </div>
      {/* Cards */}
      <div className="flex flex-col sm:flex-col md:flex-row items-center justify-center gap-3 md:gap-3 lg:gap-20 pt-10 px-4 md:px-2 flex-wrap">
        <HomeCard
          title="Exam papers"
          description="NEET , JEE & All Competitive Exma PYQs"
          image={pyqIcon}
          buttonText="Explore papers"
          onLink={() => navigate("/pyq")}
        />

        <HomeCard
          title="Pratice Question"
          description="Quizzes & Topic-Wise Test"
          image={praticeIcon}
          buttonText="Start Quizzes"
          onLink={() => navigate("/exams")}
        />

        <HomeCard
          title="News"
          description="Latest Exam & Education Updates"
          image={eductionIcon}
          buttonText="View News"
          onLink={() => navigate("/news")}
        />
      </div>
    </section>
  );
};

export default Hero;
