import trophyImage from "../../assets/result/trophy.webp";

const ResultSideBar = ({ date, total, totalTime, timeTaken }) => {
  return (
    <div className="w-full sm:w-48 md:w-52 lg:w-55 bg-white/15 border-b sm:border-b-0 sm:border-r border-white/10 flex flex-col">
      {/* Trophy section */}
      <div className="flex flex-col sm:flex-col items-center text-center px-3 sm:px-1 py-3 sm:py-2 border-b border-white/10">
        <img
          src={trophyImage}
          alt="trophy"
          className="w-20 h-20 sm:w-24 sm:h-24 lg:w-30 lg:h-30 object-contain mb-2 sm:mb-3 drop-shadow-lg"
        />
        <p className="text-[13px] sm:text-[14px] lg:text-[15px] font-semibold mb-1">
          Well Done!
        </p>
        <p className="text-[11px] sm:text-[11.5px] text-gray-600">
          You have completed the test.
        </p>
      </div>

      {/* Info section */}
      <div className="grid grid-cols-2 sm:flex sm:flex-col px-3 sm:px-4 py-2">
        <div className="py-2 sm:py-2.5 border-b border-gray-400/40 col-span-1 sm:col-span-full pr-2 sm:pr-0">
          <p className="text-[9px] sm:text-[10px] font-semibold text-gray-500 tracking-wider uppercase mb-1">
            Test Date
          </p>
          <p className="text-[11px] sm:text-[12px] lg:text-[13px] text-gray-700">
            {date}
          </p>
        </div>

        <div className="py-2 sm:py-2.5 border-b border-gray-400/40 col-span-1 sm:col-span-full pl-2 sm:pl-0">
          <p className="text-[9px] sm:text-[10px] font-semibold text-gray-500 tracking-wider uppercase mb-1">
            Total Questions
          </p>
          <p className="text-[11px] sm:text-[12px] lg:text-[13px] text-gray-700">
            {total}
          </p>
        </div>

        <div className="py-2 sm:py-2.5 border-b border-gray-400/40 col-span-1 sm:col-span-full pr-2 sm:pr-0">
          <p className="text-[9px] sm:text-[10px] font-semibold text-gray-500 tracking-wider uppercase mb-1">
            Total Time
          </p>
          <p className="text-[11px] sm:text-[12px] lg:text-[13px] text-gray-700">
            {totalTime}
          </p>
        </div>

        <div className="py-2 sm:py-2.5 col-span-1 sm:col-span-full pl-2 sm:pl-0">
          <p className="text-[9px] sm:text-[10px] font-semibold text-gray-500 tracking-wider uppercase mb-1">
            Time Taken
          </p>
          <p className="text-[11px] sm:text-[12px] lg:text-[13px] text-gray-700">
            {timeTaken}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultSideBar;
