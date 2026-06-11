import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Home from "../pages/Home";
import PyqPapers from "../pages/PyqPapers";
import ExamPrep from "../pages/ExamPrep";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<Home />} />
      <Route path="/pyq" element={<PyqPapers />} />
      <Route path="/exams" element={<ExamPrep />} />
    </Routes>
  );
};

export default AppRoutes;
