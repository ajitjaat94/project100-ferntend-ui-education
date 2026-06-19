import PageHero from "../components/PageHero";
import examHeroImage from "../assets/exam/exam-hero-image.webp";
import ExamSearchFilter from "../components/exams/ExamSearchFilter";
import ExamGridContainer from "../components/exams/ExamGridContainer";
import examBgImage from "../assets/exam/exam-bg-imge.webp";
import axiosInstance from "../services/axiosInstance";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ExamPrep = () => {
  const [question, setQuestion] = useState([]);
  const navigate = useNavigate();

  const handleApplyFilter = async (exam, difficulty, subject) => {
    await fetchCards(exam, difficulty, subject);
  };

  const fetchCards = async (exam, difficulty, subject) => {
    try {
      const res = await axiosInstance.get(
        `/question/card?category=${exam}&difficulty=${difficulty}&subject=${subject}`,
      );
      setQuestion(res.data.cards);
      // console.log("Card", res.data);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    fetchCards("All", "All", "All");
  }, []);

  // Session api
  const startPractice = async (item) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await axiosInstance.post(
        "/question/question",
        {
          category: item.category,
          level: item.difficulty,
          exam: item.subject,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      navigate(`/practice/${res.data.message.sessionId}`, {
        state: {
          title: item.title,
          subject: item.subject,
          total: item.totalQuestions,
        },
      });
      //console.log(res.data.message.sessionId);
      //console.log(res.data);
    } catch (error) {
      console.log(error);
      if (
        error.response?.status === 401 ||
        error.response?.status === 403 ||
        error.response?.status === 500
      ) {
        localStorage.removeItem("accessToken");
        navigate("/login");
        return;
      }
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
          <ExamGridContainer
            question={question}
            startPractice={startPractice}
          />
        </div>
      </div>
    </div>
  );
};

export default ExamPrep;
