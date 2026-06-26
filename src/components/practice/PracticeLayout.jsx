import PracticeHeader from "./PracticeHeader";
import QuestionNumberGrid from "./QuestionNumberGrid";
import QuestionPanel from "./QuestionPanel";
import bgImage from "../../assets/exam/exam-bg-imge.webp";
import PracticeSidebar from "./PracticeSidebar";
import FooterHero from "./FooterHero";
import { useNavigate } from "react-router-dom";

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
  return (
    <div className="min-h-screen p-5 md:p-5 lg:p-10 flex items-center justify-center  ">
      {/*Desktop Background */}
      <div
        className="absolute inset-0 bg-cover bg-center "
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>
      <div className="relative z-10 bg-white/15 border border-white/10 rounded-xl overflow-hidden">
        {/* PraticeHeader */}
        <PracticeHeader title={title} subtitle={subject} total={total} />

        <div className="flex flex-col lg:flex-row gap-4 md:gap-10 lg:gap-15 justify-center items-start">
          {/* Question Number Grid */}
          <QuestionNumberGrid
            number={totalQuestion}
            currentIndex={index}
            onQuestionClick={setIndex}
          />

          {/* Question Panel */}
          <QuestionPanel
            number={1}
            question={question?.question || ""}
            options={question?.option || []}
            onSkip={onSkip}
            onAnswer={onAnswer}
            nextButton={nextButton}
          />

          {/* right sidebar */}
          <PracticeSidebar onSaveNote={(note) => console.log("note:", note)} />
        </div>
        {/* Footer Hero */}
        <FooterHero
          onExit={() => navigate("/exams")}
          onSubmit={() => {
            submitResult();
          }}
        />
      </div>
    </div>
  );
};

export default PracticeLayout;
