import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, BookOpen } from "lucide-react";
import { EXERCISES } from "../data/exercises";
import { ExerciseAnimation } from "../components/exercise/ExerciseAnimation";
import { MuscleMap } from "../components/exercise/MuscleMap";

export const ExerciseDetailPage: React.FC = () => {
  const { exerciseId } = useParams<{ exerciseId: string }>();
  const navigate = useNavigate();

  const exercise = exerciseId ? EXERCISES[exerciseId] : null;

  if (!exercise) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
        <h2 className="text-base font-bold text-slate-300">Exercise Not Found</h2>
        <button onClick={() => navigate(-1)} className="mt-3 text-xs text-lime-400 font-bold">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-36 safe-bottom max-w-lg mx-auto p-4 space-y-4">
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="text-xs font-bold text-lime-400 uppercase tracking-widest flex items-center gap-1">
          <BookOpen size={14} /> Exercise Form Library
        </span>
        <div className="w-9 h-9" />
      </div>

      <div className="space-y-1">
        <h1 className="text-xl font-extrabold text-slate-100">{exercise.name}</h1>
        <div className="text-xs text-lime-400 font-bold">{exercise.primaryMuscles.join(" • ")}</div>
      </div>

      <ExerciseAnimation
        exerciseId={exercise.id}
        animationType={exercise.animationType}
        exerciseName={exercise.name}
      />

      <MuscleMap
        primaryMuscles={exercise.primaryMuscles}
        secondaryMuscles={exercise.secondaryMuscles}
      />

      {/* Setup */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-2">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Setup Instructions</h3>
        <ul className="space-y-1.5 pl-4 list-disc text-xs text-slate-300">
          {exercise.setup.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ul>
      </div>

      {/* Execution */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-2">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Execution Steps</h3>
        <ul className="space-y-1.5 pl-4 list-disc text-xs text-slate-300">
          {exercise.execution.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
