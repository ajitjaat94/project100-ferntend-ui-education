import ExamContentCard from "./ExamContentCard";
import { useNavigate } from "react-router-dom";
import "../../styles/scrollbar.css"

const ExamGridContainer = ({ question, sessionId }) => {
  const navigate = useNavigate();
  return (
    <section className=" h-175 overflow-y-auto hide-scrollbar">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-6 m-10 ">
        {question?.map((item) => (
          <ExamContentCard
            key={item._id}
            title={item.title}
            subject={item.subject}
            exam={item.category}
            level={item.difficulty}
            questions={item.totalQuestions}
            marks={item.marks}
            attempts="2.4k"
             duration="60"
            accentColor="bg-orange-500"
            iconColor="text-orange-400"
            iconBg="bg-orange-500/10"
            primaryButton={{
              onClick: () => navigate(`/practice/${sessionId}`),
            }}
            secondaryButton={{
              onClick: () => navigate(`/practice/${sessionId}`),
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default ExamGridContainer;
