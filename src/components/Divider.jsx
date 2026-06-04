import {
  FaBookOpen,
  FaGraduationCap,
  FaFlask,
  FaAtom,
  FaTrophy,
} from "react-icons/fa";

const Divider = () => {
  return (
    <div className=" hidden w-full bg-blue-500/30 py-3 px-6 md:flex items-center gap-6 max-sm:gap-3  backdrop:blur-sm ">
      {/* Left line */}
      <div className="flex-1 h-px bg-blue-500/70" />

      {/* Items */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-orange-600  animate-pulse" />
          <span className="text-white rounded-full py-1 px-2 text-xs font-serif bg-green-500 font-semibold">
            Recommended PYQs
          </span>
        </div>

        <span className="text-blue-500">|</span>

        <div className="flex items-center gap-1.5">
          <FaBookOpen className="text-blue-500 text-xl" />
          <span className="text-white px-2 py-1 text-xs bg-orange-500 rounded-full font-serif font-semibold">
            500+ Papers
          </span>
        </div>

        <span className="text-blue-500">|</span>

        <div className="flex items-center gap-1.5">
          <FaGraduationCap className="text-blue-500 text-xl" />
          <span className="text-white px-2 py-1 text-xs bg-orange-500 rounded-full font-serif font-semibold">
            50K+ Students
          </span>
        </div>

        <span className="text-blue-500">|</span>

        <div className="flex items-center gap-1.5">
          <FaFlask className="text-blue-500 text-xl" />
          <span className="text-white px-2 py-1 text-xs bg-orange-500 rounded-full font-serif font-semibold">
            NEET
          </span>
        </div>

        <span className="text-blue-500">|</span>

        <div className="flex items-center gap-1.5">
          <FaAtom className="text-blue-500 text-xl" />
          <span className="text-white px-2 py-1 text-xs bg-orange-500 rounded-full font-serif font-semibold">
            JEE
            </span>
        </div>

        <span className="text-blue-500">|</span>

        <div className="flex items-center gap-1.5">
          <FaTrophy className="text-blue-500 text-xl" />
          <span className="text-white px-2 py-1 text-xs bg-orange-500  rounded-full font-serif font-semibold">
            All Exams
          </span>
          <span className=" bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            FREE
          </span>
        </div>
      </div>

      {/* Right line */}
      <div className="flex-1 h-px bg-blue-500/70" />
    </div>
  );
};

export default Divider;
