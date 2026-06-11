import PageHero from "../components/PageHero";
import examHeroImage from "../assets/exam/exam-hero-image.webp";
import ExamSearchFilter from "../components/exams/ExamSearchFilter";
import ExamGridContainer from "../components/exams/ExamGridContainer";
import examBgImage from "../assets/exam/exam-bg-imge.webp";
import axios from "axios";
import { useState } from "react";

const ExamPrep = () => {
  const [sessionId, setSessionId] = useState();
  const [question, setQuestion] = useState(null);
  const token = localStorage.getItem("accessToken");
  const handleApplyFilter = async (exam, difficulty, subject) => {
    try {
      console.log({
        category: exam,
        level: difficulty,
        exam: subject,
      });

      const res = await axios.post(
        "https://project100-backend-education-software.onrender.com/api/v1/question/question",
        {
          category: exam,
          level: difficulty,
          exam: subject,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const newSessionId = res.data.message.sessionId;
      setSessionId(res.data.message.sessionId);

      console.log("first", res.data);

      const questionRes = await axios.get(
        `https://project100-backend-education-software.onrender.com/api/v1/question/byIndex/${newSessionId}/0`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setQuestion(questionRes.data.message.data);
      console.log(questionRes.data);
    } catch (error) {
      console.log("error", error);
      console.log(error.respoons);
      console.log(error.respoons?.data);
    }
  };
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
          <ExamSearchFilter onApply={handleApplyFilter} />
          {/* Pyq Gried Section */}
          <ExamGridContainer question={question} sessionId={sessionId} />
        </div>
      </div>
    </div>
  );
};

export default ExamPrep;
