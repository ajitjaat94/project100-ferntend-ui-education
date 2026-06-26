import trophyImage from "../../assets/result/trophy.webp";
const ResultSideBar = ({
  date = "May 12, 2023 · 10:30 AM",
  totalQuestions = 100,
  totalTime = "60 Min",
  timeTaken = "48 Min 32 Sec",
}) => {
  return (
    <div className="w-55 min-h-[50vh] bg-white/15   border-r border-white/1 flex flex-col">
      {/* Trophy section */}
      <div className="flex flex-col items-center text-center px-1 py-2 border-b border-white/1">
        <img
          src={trophyImage}
          alt="trophy"
          className="w-30 h-30 object-contain mb-3 drop-shadow-lg"
        />
        <p className="text-[15px] font-semibold mb-1">Well Done!</p>
        <p className="text-[11.5px]">You have completed the test.</p>
      </div>

      {/* Info section */}
      <div className="flex flex-col px-4 py-2">
        <div className="py-2.5 border-b border-gray-500">
          <p className="text-[10px] font-semibold text-gray-500 tracking-wider uppercase mb-1">
            Test Date
          </p>
          <p className="text-[13px] text-gray-700">{date}</p>
        </div>

        <div className="py-2.5 border-b border-gray-500">
          <p className="text-[10px] font-semibold text-gray-500 tracking-wider uppercase  mb-1">
            Total Questions
          </p>
          <p className="text-[13px] text-gray-700 ">{totalQuestions}</p>
        </div>

        <div className="py-2.5 border-b border-gray-500">
          <p className="text-[10px] font-semibold text-gray-500 tracking-wider uppercase  mb-1">
            Total Time
          </p>
          <p className="text-[13px] text-gray-700 ">{totalTime}</p>
        </div>

        <div className="py-2.5">
          <p className="text-[10px] font-semibold text-gray-500 tracking-wider uppercase mb-1">
            Time Taken
          </p>
          <p className="text-[13px] text-gray-700 ">{timeTaken}</p>
        </div>
      </div>
    </div>
  );
};

export default ResultSideBar;
