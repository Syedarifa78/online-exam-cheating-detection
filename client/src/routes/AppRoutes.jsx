import { Routes, Route, Navigate } from "react-router-dom";

// pages
import Dashboard from "../pages/Dashboard";
import StudentAnalysis from "../pages/StudentAnalysis";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import ExamDashboard from "../exams/ExamDashboard";

// layout
import Sidebar from "../components/common/Sidebar";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* LAYOUT ROUTE */}
      <Route element={<Sidebar />}>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exam" element={<ExamDashboard />} />
        <Route path="/exam-analysis" element={<StudentAnalysis />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
