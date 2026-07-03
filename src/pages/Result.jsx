import ResultLayout from "../components/result/ResultLayout";
import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Agar state nahi hai to home pe redirect
  if (!location.state) {
    navigate("/");
    return null;
  };

  const { result, title, subject, total } = location.state;

  return (
    <ResultLayout
      result={result}
      title={title}
      subject={subject}
      total={total}
    />
  );
};

export default Result;
