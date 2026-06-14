import PracticeLayout from "../components/practice/PracticeLayout";
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const PracticePage = () => {
  const { sessionId } = useParams();
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(null);
  const [totalQuestion, setTotalQuestion] = useState(0);

  const fetchQuestion = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await axios.get(
        `https://project100-backend-education-software.onrender.com/api/v1/question/byIndex/${sessionId}/${index}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setQuestion(res.data.message.data);
      setTotalQuestion(res.data.message.session.totalQuestion);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchQuestion();
  }, [index]);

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
