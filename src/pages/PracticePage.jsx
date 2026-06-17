import PracticeLayout from "../components/practice/PracticeLayout";
import axiosInstance from "../services/axiosInstance";
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const PracticePage = () => {
  const { sessionId } = useParams();
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(null);
  const [totalQuestion, setTotalQuestion] = useState(0);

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
      console.log(res.data);
    } catch (error) {
      if (axios.isCancel(error)) return;
      console.log(error);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    // call fetch asynchronously inside the effect to avoid synchronous setState
    (async () => {
      await fetchQuestion(controller.signal);
    })();
    return () => controller.abort();
  }, [index, sessionId]);

  return (
    <>
      <PracticeLayout
        question={question}
        onNext={() => setIndex((prev) => prev + 1)}
        onSkip={() => {
          setIndex((prev) => prev + 1);
        }}
        totalQuestion={totalQuestion}
        index={index}
        setIndex={setIndex}
      />
    </>
  );
};

export default PracticePage;
