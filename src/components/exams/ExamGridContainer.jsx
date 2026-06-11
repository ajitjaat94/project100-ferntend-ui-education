import ExamContentCard from "./ExamContentCard";
import { useNavigate } from "react-router-dom";

const ExamGridContainer = ({ question, sessionId }) => {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-6 m-10 ">
      {question && (
        <ExamContentCard
          title={question.question}
          subject={question.exam}
          exam={question.category}
          level={question.level}
          year="2024"
          questions={50}
          duration={40}
          marks={120}
          attempts="2.4k"
          accentColor="bg-orange-500"
          iconColor="text-orange-400"
          iconBg="bg-orange-500/10"
          primaryButton={{ onClick: () => navigate(`/pracetice/${sessionId}`) }}
          secondaryButton={{
            onClick: () => navigate(`/pracetice/${sessionId}`),
          }}
        />
      )}
    </div>
  );
};

export default ExamGridContainer;
