const ResultSideBar = ({
  date = "May 12, 2023 · 10:30 AM",
  attemptedBy = "Aspirant",
  totalQuestions = 100,
  totalTime = "60 Min",
  timeTaken = "48 Min 32 Sec",
}) => {
  return (
    <div className="w-[220px] min-h-[50vh] bg-[#0f1535] border-r border-white/[0.08] flex flex-col">
      {/* Trophy section */}
      <div className="flex flex-col items-center text-center px-4 py-6 border-b border-white/[0.07]">
        <img
          src="https://img.magnific.com/free-vector/trophy_78370-345.jpg?semt=ais_hybrid&w=740&q=80"
          alt="trophy"
          className="w-24 h-24 object-contain mb-3 drop-shadow-lg"
        />
        <p className="text-[15px] font-semibold text-white/88 mb-1">
          Well Done!
        </p>
        <p className="text-[11.5px] text-white/30">
          You have completed the test.
        </p>
      </div>

      {/* Info section */}
      <div className="flex flex-col px-4 py-2">
        <div className="py-2.5 border-b border-white/[0.06]">
          <p className="text-[10px] font-semibold tracking-wider uppercase text-white/25 mb-1">
            Test Date
          </p>
          <p className="text-[13px] text-white/70">{date}</p>
        </div>

        <div className="py-2.5 border-b border-white/[0.06]">
          <p className="text-[10px] font-semibold tracking-wider uppercase text-white/25 mb-1">
            Attempted By
          </p>
          <p className="text-[13px] text-white/70">{attemptedBy}</p>
        </div>

        <div className="py-2.5 border-b border-white/[0.06]">
          <p className="text-[10px] font-semibold tracking-wider uppercase text-white/25 mb-1">
            Total Questions
          </p>
          <p className="text-[13px] text-white/70">{totalQuestions}</p>
        </div>

        <div className="py-2.5 border-b border-white/[0.06]">
          <p className="text-[10px] font-semibold tracking-wider uppercase text-white/25 mb-1">
            Total Time
          </p>
          <p className="text-[13px] text-white/70">{totalTime}</p>
        </div>

        <div className="py-2.5">
          <p className="text-[10px] font-semibold tracking-wider uppercase text-white/25 mb-1">
            Time Taken
          </p>
          <p className="text-[13px] text-white/70">{timeTaken}</p>
        </div>
      </div>
    </div>
  );
};

export default ResultSideBar;
