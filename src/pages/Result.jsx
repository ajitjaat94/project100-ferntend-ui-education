import ResultLayout from "../components/result/ResultLayout";
import { useLocation } from "react-router-dom";
//----------------------------------------------------------------------
// Result component to display the result of a quiz or test
const Result = () => {
  const location = useLocation();
  //console.log("location", location);
  //console.log("location state", location.state);
  const result = location.state.result;
  const { title, subject, total } = location.state || {};
  //console.log("tilte", title, subject, total);
  //console.log("Result Page", result);
  return (
    <>
      <ResultLayout
        result={result}
        title={title}
        subject={subject}
        total={total}
      />
    </>
  );
};

export default Result;
