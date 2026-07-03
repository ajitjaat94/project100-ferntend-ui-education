import { useState } from "react";
import ActionButtons from "./ActionButtons";

const QuestionOptions = ({ options, onSkip, onAnswer, nextButton }) => {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      {/* Options */}
      <div className="flex flex-col gap-1.5 sm:gap-2 lg:gap-2.5 mb-5 sm:mb-6 lg:mb-8">
        {options.map((opt, i) => {
          const key = ["A", "B", "C", "D"][i];
          const isSelected = selected === i;
          return (
            <button
              key={i}
              onClick={() => {
                setSelected(i);
                onAnswer(i);
              }}
              className={`flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3.5 rounded-xl text-left transition-all
                ${
                  isSelected
                    ? "border-orange-500/50 bg-orange-500/10 border lg:border"
                    : "border-transparent sm:border-transparent lg:border lg:border-white/10 hover:bg-white/10"
                }`}
            >
              {/* Radio circle */}
              <div
                className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-all ${
                  isSelected
                    ? "border-orange-500 bg-orange-500"
                    : "border-white/20"
                }`}
              >
                {isSelected && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>

              {/* Option key */}
              <span
                className={`text-[11px] sm:text-xs font-semibold w-3 sm:w-4 shrink-0 ${
                  isSelected ? "text-orange-400" : "text-white/25"
                }`}
              >
                {key}
              </span>

              {/* Option text */}
              <span
                className={`text-[12px] sm:text-[13px] lg:text-[14px] transition-colors ${
                  isSelected ? "text-white/90" : "text-white/55"
                }`}
              >
                {opt.text}
              </span>
            </button>
          );
        })}
      </div>

      {/* Skip / Next buttons */}
      <div className="flex items-center gap-6 md:gap-15 lg:gap-20">
        <ActionButtons
          text="Skip"
          onClick={onSkip}
          className="w-20 h-8 text-xs sm:w-24 sm:h-9 sm:text-sm lg:w-28 lg:h-10 lg:text-base"
        />
        <ActionButtons
          text="Next →"
          onClick={() => {
            nextButton();
            setSelected(null);
          }}
          className="w-20 h-8 text-xs sm:w-24 sm:h-9 sm:text-sm lg:w-28 lg:h-10 lg:text-base"
        />
      </div>
    </div>
  );
};

export default QuestionOptions;
