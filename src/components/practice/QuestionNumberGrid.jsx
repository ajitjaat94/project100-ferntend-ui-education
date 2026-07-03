const QuestionNumberGrid = ({ number, currentIndex, onQuestionClick }) => {
  const numbers = Array.from({ length: number }, (_, i) => i + 1);

  return (
    <div className="hidden sm:block pt-4 sm:pt-6 md:pt-8 lg:pt-10 p-2 sm:p-3 md:p-4 lg:p-5 min-h-[70vh] bg-white/15">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 sm:mb-4 lg:mb-5">
        <p className="text-[11px] sm:text-[12px] md:text-[13px] lg:text-[15px] font-bold tracking-widest uppercase text-orange-600/70">
          Questions
        </p>
        <span className="text-[11px] sm:text-[12px] lg:text-[13px] text-white bg-orange-500/90 border border-white/10 rounded-full px-2 py-0.5">
          {number}
        </span>
      </div>

      {/* Question number grid */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2 lg:gap-2.5">
        {numbers.map((num) => (
          <button
            key={num}
            onClick={() => onQuestionClick(num - 1)}
            className={`w-full h-5 sm:h-6 lg:h-8 rounded-lg border text-[11px] sm:text-[12px] lg:text-[15px] cursor-pointer transition-all duration-150
              ${
                currentIndex === num - 1
                  ? "bg-white text-blue-950 font-bold border-white"
                  : "bg-white/20 text-white/80 border-white/10 hover:bg-white/30 font-medium"
              }`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionNumberGrid;
