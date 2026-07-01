import PageHero from "../components/PageHero";
import examHeroImage from "../assets/exam/exam-hero-image.webp";
import ExamSearchFilter from "../components/exams/ExamSearchFilter";
import ExamGridContainer from "../components/exams/ExamGridContainer";
import examBgImage from "../assets/exam/exam-bg-imge.webp";
import axiosInstance from "../services/axiosInstance";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
//----------------------------------------------------------------------------
// ExamPrep page for managing exam preparation and practice sessions

const ExamPrep = () => {
  const [question, setQuestion] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Filter apply hone pe fetch
  const handleApplyFilter = async (exam, difficulty, subject) => {
    await fetchCards(exam, difficulty, subject);
  };

  // Cards fetch karna
  const fetchCards = async (
    exam = "All",
    difficulty = "All",
    subject = "All",
  ) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/question/card", {
        params: { category: exam, difficulty, subject },
      });
      setQuestion(res.data.cards);
    } catch (error) {
      console.error("Cards fetch error:", error);
      setQuestion([]);
    } finally {
      setLoading(false);
    }
  };

  // Default data on mount
  useEffect(() => {
    fetchCards();
  }, []);

  // Practice session start karna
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
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      navigate(`/practice/${res.data.message.sessionId}`, {
        state: {
          title: item.title,
          subject: item.subject,
          total: item.totalQuestions,
        },
      });
    } catch (error) {
      console.error("Practice start error:", error);
      // 401/403/500 pe login pe redirect
      if ([401, 403, 500].includes(error.response?.status)) {
        localStorage.removeItem("accessToken");
        navigate("/login");
      }
    }
  };

  return (
    <div>
      {/* Hero section */}
      <PageHero
        title="Question Practice Quiz"
        subtitle="Access and Practice PYQ papers of all major exams to boost your preparation and score better."
        image={examHeroImage}
      />

      {/* Main section */}
      <div className="relative">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${examBgImage})` }}
        ></div>

        {/* Content */}
        <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-12 py-6 sm:py-8 md:py-10">
          {/* Filter section */}
          <ExamSearchFilter onApply={handleApplyFilter} loading={loading} />

          {/* Cards grid */}
          <div className="mt-6 sm:mt-8 max-h-[70vh] sm:max-h-[75vh] overflow-y-auto pr-1 sm:pr-2">
            <ExamGridContainer
              question={question}
              startPractice={startPractice}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamPrep;
