import PageHero from "../components/PageHero";
import examHeroImage from "../assets/exam/exam-hero-image.webp";
import ExamSearchFilter from "../components/exams/ExamSearchFilter";
import ExamGridContainer from "../components/exams/ExamGridContainer";
import examBgImage from "../assets/exam/exam-bg-imge.webp";

const ExamPrep = () => {
  return (
    <div className="">
      <div className=" z-10">
        {/* Hero section */}
        <PageHero
          title="Question Pratice Quize Pratice "
          subtitle="Access and Practice PYQ papers of all major exams to boost your preparation and score better."
          image={examHeroImage}
        />
      </div>
      {/* main section */}
      <div className="relative min-h-screen">
        {/*Desktop Background */}
        <div
          className="absolute inset-0 bg-cover bg-center "
          style={{ backgroundImage: `url(${examBgImage})` }}
        ></div>
        {/*Overlay  */}
        {/* <div className="absolute inset-0 bg-black/10 bg-opacity-50/10"></div> */}

        <div className="relative z-10">
          {/* Filter and search section */}
          <ExamSearchFilter setPyqData />
          {/* Pyq Gried Section */}
          <ExamGridContainer pyqData />
        </div>
      </div>
    </div>
  );
};

export default ExamPrep;
