import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Home from "../pages/Home";
import PyqPapers from "../pages/PyqPapers";
import ExamPrep from "../pages/ExamPrep";
import PracticePage from "../pages/PracticePage";
import Result from "../pages/Result";
import NewsPage from "../pages/NewsPage";
import Profile from "../pages/Profile";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<Home />} />
      <Route path="/pyq" element={<PyqPapers />} />
      <Route path="/exams" element={<ExamPrep />} />
      <Route path="/practice/:sessionId" element={<PracticePage />} />
      <Route path="/result" element={<Result />} />
      <Route path="/news" element={<NewsPage />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
};

export default AppRoutes;
