import QuestionOptions from "./QuestionOptions";

const QuestionPanel = ({ question, options, onSkip, onAnswer, nextButton }) => {
  return (
    <div className="w-full min-w-[50vw] mx-auto px-3 sm:px-4 py-5 sm:py-8">
      {/* Question text */}
      <p className="text-[14px] sm:text-[15px] lg:text-[16px] text-white/90 leading-relaxed mb-5 sm:mb-7">
        {question}
      </p>

      {/* Options and buttons */}
      <div className="mt-4 sm:mt-6">
        <QuestionOptions
          options={options}
          onSkip={onSkip}
          onAnswer={onAnswer}
          nextButton={nextButton}
        />
      </div>
    </div>
  );
};

export default QuestionPanel;
