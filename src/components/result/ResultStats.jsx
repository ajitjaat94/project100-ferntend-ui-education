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
    <div className=" border border-white/30 rounded-2xl p-8 mt-5">
      <p className="text-[20px] font-semibold text-gray-500 mb-4">Your Score</p>

      <div className="flex items-center gap-5 flex-wrap">
        {/* Score circle */}
        <div className="flex flex-col items-center justify-center w-22 h-22 rounded-full bg-white/30 border-4 border-blue-500 shrink-0">
          <span className="text-[22px] font-bold text-orange-500 leading-none">
            {score}
          </span>
          <span className="text-[14px] text-blue-500 shadow-2xl">/{total}</span>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-20 bg-white/40" />

        {/* Stat cards */}
        <div className="flex gap-2 flex-wrap flex-1">
          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/40 flex-1 min-w-18">
            <BsCheckCircleFill className="text-green-400 text-xl" />
            <span className="text-[17px] font-semibold text-green-400">
              {correct}
            </span>
            <span className="text-[11px] text-gray-500">Correct</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/40 flex-1 min-w-18">
            <BsXCircleFill className="text-red-400 text-xl" />
            <span className="text-[17px] font-semibold text-red-400">
              {incorrect}
            </span>
            <span className="text-[11px] text-gray-500">Incorrect</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/40 flex-1 min-w-18">
            <BsDashCircleFill className="text-white text-xl" />
            <span className="text-[17px] font-semibold text-white">
              {unattempted}
            </span>
            <span className="text-[11px] text-gray-500">Unattempted</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/40 flex-1 min-w-18">
            <AiFillStar className="text-indigo-400 text-xl" />
            <span className="text-[17px] font-semibold text-indigo-400">
              {rank}
            </span>
            <span className="text-[11px] text-gray-500">Rank</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/40 flex-1 min-w-18">
            <MdBarChart className="text-orange-400 text-xl" />
            <span className="text-[17px] font-semibold text-orange-400">
              {percentile}
            </span>
            <span className="text-[11px] text-gray-500">Percentile</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultStats;
