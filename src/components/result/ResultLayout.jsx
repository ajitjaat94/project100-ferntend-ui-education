import ResultHeader from "./ResultHeader";
import ResultSideBar from "./ResultSideBar";
import ResultStats from "./ResultStats";
import ResultFooter from "./ResultFooter";
import { useNavigate } from "react-router-dom";
import bgImage from "../../assets/bgReuse.webp";

const ResultLayout = ({ title, subject, total, result }) => {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden min-h-screen p-3 sm:p-5 lg:p-8 flex items-center justify-center">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      <div className="relative z-10 w-full sm:w-auto bg-white/10 border border-white/10 backdrop-blur-sm rounded-xl overflow-hidden">
        {/* Result Header */}
        <ResultHeader title={title} subtitle={subject} total={total} />

        {/* Main content - mobile pe column, sm+ pe row */}
        <div className="flex flex-col sm:flex-row gap-0 justify-center items-stretch">
          {/* Left sidebar */}
          <ResultSideBar
            date="May 12, 2023 · 10:30 AM"
            total={total}
            totalTime="60 Min"
            timeTaken="48 Min 32 Sec"
          />

          {/* Result stats */}
          <ResultStats
            score={result.correct}
            total={result.totalQuestion}
            correct={result.correct}
            incorrect={result.wrong}
            unattempted={result.unattemptQuestions}
            rank={1587}
            totalRank={45231}
            percentile={result.percentage}
          />
        </div>

        {/* Footer */}
        <ResultFooter
          onExit={() => navigate("/")}
          onDashboard={() => navigate("/dashboard")}
        />
      </div>
    </div>
  );
};

export default ResultLayout;
