import PracticeLayout from "../components/practice/PracticeLayout";
import axiosInstance from "../services/axiosInstance";
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const PracticePage = () => {
  const navigate = useNavigate();
  const { sessionId } = useParams();
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(null);
  const [totalQuestion, setTotalQuestion] = useState(0);
  const [answer, setAnswer] = useState([]);
  //Question index api
  const fetchQuestion = async (signal) => {
    try {
      const res = await axiosInstance.get(
        `/question/byIndex/${sessionId}/${index}`,
        {
          signal,
        },
      );
      setQuestion(res.data.message.data);
      setTotalQuestion(res.data.message.session.totalQuestion);
      //console.log(res.data);
    } catch (error) {
      if (axios.isCancel(error)) return;
      console.log(error);
    }
  };
  //console.log("SessionId=", sessionId);

  useEffect(() => {
    const controller = new AbortController();
    // call fetch asynchronously inside the effect to avoid synchronous setState
    (async () => {
      await fetchQuestion(controller.signal);
    })();
    return () => controller.abort();
  }, [index, sessionId]);

  //Submit api
  const handleAnswer = (selectOption) => {
    setAnswer((prev) => {
      const filtered = prev.filter((item) => item.questionId !== question._id);
      return [
        ...filtered,
        {
          questionId: question._id,
          selectOption,
        },
      ];
    });
  };
  console.log("sessionId", sessionId);

  const submitAnswer = async () => {
    try {
      await axiosInstance.post("/question/submit", {
        sessionId,
        answers: answer,
      });
      //console.log("submit api", res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleNext = async () => {
    await submitAnswer();
    if (index < totalQuestion - 1) {
      setIndex((prev) => prev + 1);
    }
  };
  //console.log("sumitAnswer", submitAnswer);
  //console.log("answer", answer);

  //
  const location = useLocation();
  //console.log("practicePage", location.state);
  const { title, subject, total } = location.state || {};

  //Result Api
  const resultData = async () => {
    try {
      const res = await axiosInstance.get(`/question/result/${sessionId}`, {});
      navigate("/result", {
        state: { result: res.data, title, subject, total },
      });
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleSubmit = async () => {
    await submitAnswer();
    await resultData();
  };
  return (
    <>
      <PracticeLayout
        question={question}
        onSkip={() => {
          setIndex((prev) => prev + 1);
        }}
        totalQuestion={totalQuestion}
        index={index}
        setIndex={setIndex}
        onAnswer={handleAnswer}
        title={title}
        subject={subject}
        total={total}
        nextButton={handleNext}
        submitResult={handleSubmit}
      />
    </>
  );
};

export default PracticePage;
