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
    <div className="bg-white/60 border border-white/10 rounded-2xl p-5">
      <p className="text-[13px] font-semibold text-white/40 mb-4">Your Score</p>

      <div className="flex items-center gap-5 flex-wrap">
        {/* Score circle */}
        <div className="flex flex-col items-center justify-center w-[88px] h-[88px] rounded-full border-[4px] border-blue-500 shrink-0">
          <span className="text-[22px] font-bold text-white leading-none">
            {score}
          </span>
          <span className="text-[11px] text-white/30">/{total}</span>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-[70px] bg-white/[0.07]" />

        {/* Stat cards */}
        <div className="flex gap-2 flex-wrap flex-1">
          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/[0.03] flex-1 min-w-[72px]">
            <BsCheckCircleFill className="text-green-400 text-xl" />
            <span className="text-[17px] font-semibold text-green-400">
              {correct}
            </span>
            <span className="text-[11px] text-white/30">Correct</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/[0.03] flex-1 min-w-[72px]">
            <BsXCircleFill className="text-red-400 text-xl" />
            <span className="text-[17px] font-semibold text-red-400">
              {incorrect}
            </span>
            <span className="text-[11px] text-white/30">Incorrect</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/[0.03] flex-1 min-w-[72px]">
            <BsDashCircleFill className="text-white/40 text-xl" />
            <span className="text-[17px] font-semibold text-white/50">
              {unattempted}
            </span>
            <span className="text-[11px] text-white/30">Unattempted</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/[0.03] flex-1 min-w-[72px]">
            <AiFillStar className="text-indigo-400 text-xl" />
            <span className="text-[17px] font-semibold text-indigo-400">
              {rank}
            </span>
            <span className="text-[11px] text-white/30">Rank</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border border-white/8 bg-white/[0.03] flex-1 min-w-[72px]">
            <MdBarChart className="text-orange-400 text-xl" />
            <span className="text-[17px] font-semibold text-orange-400">
              {percentile}
            </span>
            <span className="text-[11px] text-white/30">Percentile</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultStats;
