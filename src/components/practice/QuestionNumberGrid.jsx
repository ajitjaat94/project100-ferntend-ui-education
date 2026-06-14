const QuestionNumberGrid = ({ number, currentIndex, onQuestionClick }) => {
  const numbers = Array.from({ length: number }, (_, i) => i + 1);

  return (
    <div className="pt-6 p-2 md:p-5  md:pt-10 min-h-[70vh] bg-white/15">
      <div className="flex items-center justify-between mb-5">
        <p className="text-[15px] font-bold  tracking-widest uppercase text-orange-600/70 ">
          Questions
        </p>
        <span className="text-[13px] text-white bg-orange-500/90 border  border-white/8 rounded-full px-2 py-0.5">
          {number}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 40px)",
          gap: "10px",
        }}
      >
        {numbers.map((num) => (
          <button
            key={num}
            onClick={()=> onQuestionClick(num - 1)}
            className={
              currentIndex === num - 1 
              ? "bg-orange-500 text-white" : "bg-white/20 text-white"
            }
            style={{
              width: "40px",
              height: "36px",
              borderRadius: "8px",
              border: "0.5px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.20)",
              color: "rgba(255,255,255,1.1)",
              fontSize: "13px",
              fontWeight: "500",
              cursor: "pointer",
            }}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionNumberGrid;
