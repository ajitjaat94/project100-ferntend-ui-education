import {
  BsCheckCircleFill,
  BsXCircleFill,
  BsDashCircleFill,
} from "react-icons/bs";
import { AiFillStar } from "react-icons/ai";
import { MdBarChart } from "react-icons/md";

const ResultStats = ({
  score,
  total,
  correct,
  incorrect,
  unattempted,
  rank,
  percentile,
}) => {
  return (
    <div className="flex-1 border border-white/20 rounded-2xl p-4 sm:p-6 lg:p-8 m-3 sm:m-4 lg:m-5">
      <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-semibold text-gray-500 mb-3 sm:mb-4">
        Your Score
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
        {/* Score circle */}
        <div className="flex flex-col items-center justify-center w-20 h-20 sm:w-22 sm:h-22 rounded-full bg-white/30 border-4 border-blue-500 shrink-0">
          <span className="text-[20px] sm:text-[22px] font-bold text-orange-500 leading-none">
            {score}
          </span>
          <span className="text-[12px] sm:text-[14px] text-blue-500">
            /{total}
          </span>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-20 bg-white/40" />

        {/* Stat cards */}
        <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 flex-1 w-full">
          {/* Correct */}
          <div className="flex flex-col items-center gap-1 sm:gap-1.5 px-2 sm:px-4 py-2 sm:py-3 rounded-xl border border-white/10 bg-white/40 flex-1 min-w-0">
            <BsCheckCircleFill className="text-green-400 text-lg sm:text-xl" />
            <span className="text-[14px] sm:text-[16px] lg:text-[17px] font-semibold text-green-400">
              {correct}
            </span>
            <span className="text-[10px] sm:text-[11px] text-gray-500">
              Correct
            </span>
          </div>

          {/* Incorrect */}
          <div className="flex flex-col items-center gap-1 sm:gap-1.5 px-2 sm:px-4 py-2 sm:py-3 rounded-xl border border-white/10 bg-white/40 flex-1 min-w-0">
            <BsXCircleFill className="text-red-400 text-lg sm:text-xl" />
            <span className="text-[14px] sm:text-[16px] lg:text-[17px] font-semibold text-red-400">
              {incorrect}
            </span>
            <span className="text-[10px] sm:text-[11px] text-gray-500">
              Incorrect
            </span>
          </div>

          {/* Unattempted */}
          <div className="flex flex-col items-center gap-1 sm:gap-1.5 px-2 sm:px-4 py-2 sm:py-3 rounded-xl border border-white/10 bg-white/40 flex-1 min-w-0">
            <BsDashCircleFill className="text-white text-lg sm:text-xl" />
            <span className="text-[14px] sm:text-[16px] lg:text-[17px] font-semibold text-white">
              {unattempted}
            </span>
            <span className="text-[10px] sm:text-[11px] text-gray-500">
              Unattempted
            </span>
          </div>

          {/* Rank */}
          <div className="flex flex-col items-center gap-1 sm:gap-1.5 px-2 sm:px-4 py-2 sm:py-3 rounded-xl border border-white/10 bg-white/40 flex-1 min-w-0">
            <AiFillStar className="text-indigo-400 text-lg sm:text-xl" />
            <span className="text-[14px] sm:text-[16px] lg:text-[17px] font-semibold text-indigo-400">
              {rank}
            </span>
            <span className="text-[10px] sm:text-[11px] text-gray-500">
              Rank
            </span>
          </div>

          {/* Percentile */}
          <div className="flex flex-col items-center gap-1 sm:gap-1.5 px-2 sm:px-4 py-2 sm:py-3 rounded-xl border border-white/10 bg-white/40 flex-1 min-w-0">
            <MdBarChart className="text-orange-400 text-lg sm:text-xl" />
            <span className="text-[14px] sm:text-[16px] lg:text-[17px] font-semibold text-orange-400">
              {percentile}
            </span>
            <span className="text-[10px] sm:text-[11px] text-gray-500">
              Percentile
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultStats;
