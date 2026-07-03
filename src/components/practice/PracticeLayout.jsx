import PracticeHeader from "./PracticeHeader";
import QuestionNumberGrid from "./QuestionNumberGrid";
import QuestionPanel from "./QuestionPanel";
import bgImage from "../../assets/exam/exam-bg-imge.webp";
import PracticeSidebar from "./PracticeSidebar";
import FooterHero from "./FooterHero";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const PracticeLayout = ({
  question,
  onSkip,
  onAnswer,
  totalQuestion,
  index,
  setIndex,
  title,
  subject,
  total,
  nextButton,
  submitResult,
}) => {
  const navigate = useNavigate();
  // Mobile drawer state - sirf notes ke liye
  const [showNotes, setShowNotes] = useState(false);

  return (
    <div className="min-h-screen p-3 sm:p-5 lg:p-10 flex items-center justify-center">
      {/*Desktop Background */}
      <div
        className="fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      {/* Fixed width card - sidebar toggle hone se ab ye kabhi shrink nahi hoga */}
      <div className="relative z-10 w-full sm:w-180 md:w-225 lg:w-300 max-w-[95vw] bg-white/15 border border-white/10 rounded-xl overflow-hidden flex flex-col">
        {/* PracticeHeader */}
        <div className="shrink-0 w-full">
          <PracticeHeader title={title} subtitle={subject} total={total} />
        </div>

        {/* Mobile Toolbar - sirf mobile pe */}
        <div className="shrink-0 flex items-center justify-between px-4 py-2 border-b border-white/10 sm:hidden">
          <span className="text-white/70 text-xs font-medium">
            Q {index + 1} / {totalQuestion}
          </span>

          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              showNotes
                ? "bg-orange-500 text-white"
                : "bg-white/10 text-white/70"
            }`}
          >
            Notes
          </button>
        </div>

        {/* Mobile Drawers - sirf notes */}
        <div className="sm:hidden">
          {showNotes && (
            <div className="border-b border-white/10 bg-white/5">
              <PracticeSidebar
                onSaveNote={(note) => console.log("note:", note)}
              />
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 lg:gap-15 justify-center items-stretch flex-1 min-h-0">
          {/* Question Number Grid - mobile pe hidden */}
          <div className="hidden sm:block shrink-0">
            <QuestionNumberGrid
              number={totalQuestion}
              currentIndex={index}
              onQuestionClick={setIndex}
            />
          </div>

          {/* Question Panel - ab bacha hua space khud le lega jab sidebar close ho */}
          <div className="flex-1 min-w-0">
            <QuestionPanel
              number={index + 1}
              question={question?.question || ""}
              options={question?.option || []}
              onSkip={onSkip}
              onAnswer={onAnswer}
              nextButton={nextButton}
            />
          </div>

          {/* Right sidebar - mobile pe hidden */}
          <div className="hidden sm:block shrink-0">
            <PracticeSidebar
              onSaveNote={(note) => console.log("note:", note)}
            />
          </div>
        </div>

        {/* Footer Hero */}
        <div className="shrink-0 w-full">
          <FooterHero
            onExit={() => navigate("/exams")}
            onSubmit={() => {
              submitResult();
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PracticeLayout;
