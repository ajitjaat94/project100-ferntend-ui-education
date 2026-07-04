import { useNavigate } from "react-router-dom";
import Image from "../assets/baground-imagel.webp"

const NewsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${Image})` }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center gap-4 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 sm:p-12 max-w-md w-full">
        {/* Icon */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
          <span className="text-3xl sm:text-4xl">📰</span>
        </div>

        {/* Text */}
        <div className="flex flex-col gap-2">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
            News Coming Soon
          </h1>
          <p className="text-sm sm:text-base text-white/50">
            Latest exam updates aur education news jald aa rahe hain. Thoda
            intezaar karo!
          </p>
        </div>

        {/* Back button */}
        <button
          onClick={() => navigate("/")}
          className="mt-2 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all duration-200 text-white font-semibold text-sm sm:text-base px-6 py-2.5 rounded-xl"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default NewsPage;
