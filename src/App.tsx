import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MobileBottomNav } from "./components/layout/MobileBottomNav";
import { HomePage } from "./pages/HomePage";
import { WorkoutPage } from "./pages/WorkoutPage";
import { WorkoutSessionPage } from "./pages/WorkoutSessionPage";
import { ExerciseDetailPage } from "./pages/ExerciseDetailPage";
import { RecoveryPage } from "./pages/RecoveryPage";
import { ProgressPage } from "./pages/ProgressPage";
import { ProfilePage } from "./pages/ProfilePage";

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0B0D10] text-[#F3F4F6] flex flex-col font-sans selection:bg-lime-400 selection:text-slate-950">
        <div className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/workout" element={<WorkoutPage />} />
            <Route path="/workout/recovery" element={<RecoveryPage />} />
            <Route path="/workout/session/:day" element={<WorkoutSessionPage />} />
            <Route path="/exercise/:exerciseId" element={<ExerciseDetailPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        {/* Global Bottom Mobile Navigation */}
        <MobileBottomNav />
      </div>
    </BrowserRouter>
  );
};

export default App;
