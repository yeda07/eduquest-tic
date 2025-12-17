import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Levels from "./pages/Levels";
import Level from "./pages/Level";
import Results from "./pages/Results";
import TeacherDashboard from "./pages/TeacherDashboard";


export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/levels" element={<Levels />} />
        <Route path="/levels/:id" element={<Level />} />
        <Route path="/results" element={<Results />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        
      </Routes>
    </>
  );
}
