import ExamSearchFilterBar from "./ExamSearchFilterBar";
import { useState } from "react";
// ExamSearchFilter component for managing exam, subject, and difficulty state

const ExamSearchFilter = ({ onApply, loading }) => {
  const [exam, setExam] = useState("All");
  const [subject, setSubject] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  return (
    <ExamSearchFilterBar
      exam={exam}
      setExam={setExam}
      subject={subject}
      setSubject={setSubject}
      difficulty={difficulty}
      setDifficulty={setDifficulty}
      onApply={() => onApply(exam, difficulty, subject)}
      loading={loading}
    />
  );
};

export default ExamSearchFilter;
