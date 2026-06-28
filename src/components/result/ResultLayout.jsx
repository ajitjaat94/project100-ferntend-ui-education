import ResultHeader from "./ResultHeader";
import ResultSideBar from "./ResultSideBar";
import ResultStats from "./ResultStats";
import ResultFooter from "./ResultFooter";
import { useNavigate } from "react-router-dom";
import bgImage from "../../assets/bgReuse.webp";
const ResultLayout = ({ title, subject, total, result }) => {
  const navigate = useNavigate();
  return (
    <section className="">
      <div className="relative overflow-hidden min-h-screen p-2 flex items-center justify-center ">
        {/*Desktop Background */}
        <div
          className="absolute inset-0 bg-cover bg-center "
          style={{ backgroundImage: `url(${bgImage})` }}
        ></div>
        <div className="relative z-10  bg-white/10 border border-white/10 backdrop-blur-sm rounded-xl overflow-hidden">
          {/* PraticeHeader */}
          <ResultHeader title={title} subtitle={subject} total={total} />

          <div className="flex flex-col lg:flex-row gap-4 md:gap-10 lg:gap-15 justify-center items-start">
            {/* result side panel */}
            <ResultSideBar
              date="May 12, 2023 · 10:30 AM"
              total={total}
              totalTime="60 Min"
              timeTaken="48 Min 32 Sec"
            />

            {/* Question Panel */}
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

            {/* right sidebar */}
          </div>
          {/* Footer Hero */}
          <ResultFooter
            onExit={() => navigate("/")}
            onDashboard={() => navigate("/dashboard")}
          />
        </div>
      </div>
    </section>
  );
};

export default ResultLayout;
