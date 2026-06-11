import ExamSearchFilterBar from "./ExamSearchFilterBar";

import { useState } from "react";

const ExamSearchFilter = ({onApply}) => {
  const [exam, setExam] = useState("");
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState("");
  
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
          onApply={onApply}
        />
      </div>
    </>
  );
};

export default ExamSearchFilter;
