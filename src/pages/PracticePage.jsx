import PracticeLayout from "../components/practice/PracticeLayout";
import axiosInstance from "../services/axiosInstance";
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
//-------------------------------------------------------------------------
// PracticePage Handles the practice page, logic.
const PracticePage = () => {
  const navigate = useNavigate();
  const { sessionId } = useParams();
  const location = useLocation();

  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(null);
  const [totalQuestion, setTotalQuestion] = useState(0);
  const [answer, setAnswer] = useState([]);

  const { title, subject, total } = location.state || {};

  // Index ke hisaab se question fetch karna
  const fetchQuestion = async (signal) => {
    try {
      const res = await axiosInstance.get(
        `/question/byIndex/${sessionId}/${index}`,
        { signal },
      );
      setQuestion(res.data.message.data);
      setTotalQuestion(res.data.message.session.totalQuestion);
    } catch (error) {
      if (axios.isCancel(error)) return;
      console.error("Question fetch error:", error);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    (async () => await fetchQuestion(controller.signal))();
    return () => controller.abort();
  }, [index, sessionId]);

  // Answer select karna
  const handleAnswer = (selectOption) => {
    setAnswer((prev) => {
      const filtered = prev.filter((item) => item.questionId !== question._id);
      return [...filtered, { questionId: question._id, selectOption }];
    });
  };

  // Answer submit karna
  const submitAnswer = async () => {
    try {
      await axiosInstance.post("/question/submit", {
        sessionId,
        answers: answer,
      });
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  // Next question pe jana
  const handleNext = async () => {
    await submitAnswer();
    if (index < totalQuestion - 1) {
      setIndex((prev) => prev + 1);
    }
  };

  // Result fetch karke navigate karna
  const handleSubmit = async () => {
    try {
      await submitAnswer();
      const res = await axiosInstance.get(`/question/result/${sessionId}`);
      navigate("/result", {
        state: { result: res.data, title, subject, total },
      });
    } catch (error) {
      console.error("Result error:", error);
    }
  };

  return (
    <PracticeLayout
      question={question}
      totalQuestion={totalQuestion}
      index={index}
      setIndex={setIndex}
      onAnswer={handleAnswer}
      onSkip={() => setIndex((prev) => prev + 1)}
      nextButton={handleNext}
      submitResult={handleSubmit}
      title={title}
      subject={subject}
      total={total}
    />
  );
};

export default PracticePage;
