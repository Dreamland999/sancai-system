import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Analysis from "./pages/Analysis.jsx";
import Recommendation from "./pages/Recommendation.jsx";
import DrinkDetail from "./pages/DrinkDetail.jsx";
import VisualGenerate from "./pages/VisualGenerate.jsx";
import History from "./pages/History.jsx";

export default function App() {
  return (
    <div className="app-root">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/recommendation" element={<Recommendation />} />
        <Route path="/drink/:id" element={<DrinkDetail />} />
        <Route path="/visual" element={<VisualGenerate />} />
        <Route path="/history" element={<History />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
