import ExamSearchFilterBar from "./ExamSearchFilterBar";
import axios from "axios";
import { useState } from "react";

const ExamSearchFilter = () => {
  const [exam, setExam] = useState("");
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const token = localStorage.getItem("accessToken");

  const handleApplyFilter = async () => {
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
      const sessionId = res.data.data;
      console.log("first", res.data);

      const questionRes = await axios.get(
        `https://project100-backend-education-software.onrender.com/api/v1/question/byIndex/${sessionId}/0`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(questionRes.data);
    } catch (error) {
      console.log("error", error);
    }
  };
  // useEffect(() => {
  //   handleApplyFilter();
  // }, []);
  return (
    <>
      <div className=" ">
        <ExamSearchFilterBar
          exam={exam}
          setExam={setExam}
          subject={subject}
          setSubject={setSubject}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          onApply={handleApplyFilter}
        />
      </div>
    </>
  );
};

export default ExamSearchFilter;
