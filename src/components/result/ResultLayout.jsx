import ResultHeader from "./ResultHeader";
import ResultSideBar from "./ResultSideBar";
import ResultStats from "./ResultStats";
import ResultFooter from "./ResultFooter";
import { useNavigate } from "react-router-dom";
import bgImage from "../../assets/bgReuse.webp";
const ResultLayout = ({
  title = "SSC CGL Exam ",
  subject = "All",
  total = 100,
}) => {
  const navigate = useNavigate();
  return (
    <section className="">

      <div className="relative overflow-hidden min-h-screen p-2 flex items-center justify-center ">
        {/*Desktop Background */}
         <div
        className="absolute inset-0 bg-cover bg-center "
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div> 
        <div className="relative z-10  bg-white/15 border border-white/10 rounded-xl overflow-hidden">
          {/* PraticeHeader */}
          <ResultHeader title={title} subtitle={subject} total={total} />

          <div className="flex flex-col lg:flex-row gap-4 md:gap-10 lg:gap-15 justify-center items-start">
            {/* result side panel */}
            <ResultSideBar />

            {/* Question Panel */}
            <ResultStats
              score={72}
              total={100}
              correct={72}
              incorrect={24}
              unattempted={4}
              rank={1587}
              totalRank={45231}
              percentile={84.32}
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
