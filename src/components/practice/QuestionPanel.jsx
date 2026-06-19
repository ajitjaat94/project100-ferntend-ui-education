import QuestionOptions from "./QuestionOptions";

const QuestionPanel = ({
  question,
  options,
  onSkip,
  onAnswer,
  nextButton,
}) => {
  return (
    <div className=" max-w-3xl md:w-4xl mx-auto px-4 py-8 ">
      {/* Question text */}
      <p className="text-[16px] text-white/88 leading-relaxed mb-7">
        {question}
      </p>
      {/* Options and button */}

      <div className="mt-6">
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
