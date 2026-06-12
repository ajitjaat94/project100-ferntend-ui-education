import PracticeHeader from "./PracticeHeader";
import QuestionNumberGrid from "./QuestionNumberGrid";
import QuestionPanel from "./QuestionPanel";
import bgImage from "../../assets/exam/exam-bg-imge.webp";
import PracticeSidebar from "./PracticeSidebar";
import FooterHero from "./FooterHero";

const PracticeLayout = () => {
  return (
    <div className="min-h-screen p-5 md:p-5 lg:p-10 flex items-center justify-center  ">
      {/*Desktop Background */}
      <div
        className="absolute inset-0 bg-cover bg-center "
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>
      <div className="relative z-10 bg-white/15 border border-white/10 rounded-xl overflow-hidden">
        {/* PraticeHeader */}
        <PracticeHeader />

        <div className="flex flex-col lg:flex-row gap-4 md:gap-10 lg:gap-15 justify-center items-start">
          {/* Question Number Grid */}
          <QuestionNumberGrid number={25} />

          {/* Question Panel */}
          <QuestionPanel
            number={1}
            total={50}
            question=" Which of the following is the powerhouse of the cell?"
            options={[
              "Nucleus",
              "Mitochondria",
              "Endoplasmic Reticulum",
              "Golgi Apparatus",
            ]}
            onNext={(selected) => console.log("selected:", selected)}
            onSkip={() => console.log("skipped")}
          />

          {/* right sidebar */}
          <PracticeSidebar onSaveNote={(note) => console.log("note:", note)} />
        </div>
        {/* Footer Hero */}
        <FooterHero
          onExit={() => console.log("exit")}
          onSubmit={() => console.log("submit")}
        />
      </div>
    </div>
  );
};

export default PracticeLayout;
