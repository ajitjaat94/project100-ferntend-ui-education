import ResultLayout from "../components/result/ResultLayout";
import { useLocation } from "react-router-dom";

const Result = () => {
  const location = useLocation();
  const result = location.state;
  console.log("Result Page",result);
  return (
    <>
      <ResultLayout result={result} />
    </>
  );
};

export default Result;
