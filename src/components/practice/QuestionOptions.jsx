import { useState } from "react";
import ActionButtons from "./ActionButtons";

const QuestionOptions = ({ options,  onSkip, onAnswer, nextButton }) => {
  //console.log("nextButton", nextButton)
  const [selected, setSelected] = useState(null);
  return (
    <div className="">
      {/* Options */}
      <div className="flex flex-col gap-2.5 mb-8">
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
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl  text-left transition-all ${
                isSelected
                  ? "border-orange-500/50 bg-orange-500/8"
                  : "border-white/8 hover:border-white/18 hover:bg-white/10"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-all ${
                  isSelected
                    ? "border-orange-500 bg-orange-500"
                    : "border-white/20"
                }`}
              >
                {isSelected && (
                  <div className="w-1.75 h-1.75 rounded-full bg-white" />
                )}
              </div>
              <span
                className={`text-xs font-semibold w-4 shrink-0 ${
                  isSelected ? "text-orange-400" : "text-white/25"
                }`}
              >
                {key}
              </span>
              <span
                className={`text-[14px] transition-colors ${
                  isSelected ? "text-white/90" : "text-white/55"
                }`}
              >
                {opt.text}
              </span>
            </button>
          );
        })}
      </div>
      {/* Footer */}
      <div className="flex items-center justify-between">
        <ActionButtons text="Skip" onClick={onSkip} className="w-28" />
        <ActionButtons
          text="Next →"
          onClick={() => {
            nextButton();
            setSelected(null);
          }}
          className="w-28"
        />
      </div>
    </div>
  );
};

export default QuestionOptions;
