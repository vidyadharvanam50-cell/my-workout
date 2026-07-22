import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  BookOpen,
  Shuffle,
  CheckCircle2,
  Trophy,
  Minus,
  Plus,
  Sparkles
} from "lucide-react";
import confetti from "canvas-confetti";

import { WORKOUT_DAYS } from "../data/workouts";
import type { Exercise, WorkoutSessionLog, ExerciseLog, SetLog } from "../types/workout";
import { WorkoutRepository } from "../services/workoutRepository";
import { ExerciseAnimation } from "../components/exercise/ExerciseAnimation";
import { ExerciseFormGuideSheet } from "../components/exercise/ExerciseFormGuideSheet";
import { ExerciseAlternativesSheet } from "../components/exercise/ExerciseAlternativesSheet";
import { RestTimer } from "../components/workout/RestTimer";
import { CardioCard } from "../components/workout/CardioCard";

export const WorkoutSessionPage: React.FC = () => {
  const { day } = useParams<{ day: string }>();
  const navigate = useNavigate();

  // Find target workout day
  const normalizedDay = day ? day.charAt(0).toUpperCase() + day.slice(1) : "Monday";
  const baseWorkoutDay = WORKOUT_DAYS[normalizedDay] || WORKOUT_DAYS["Monday"];

  // State
  const [activeSession, setActiveSession] = useState<WorkoutSessionLog | null>(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isFormSheetOpen, setIsFormSheetOpen] = useState(false);
  const [isAltSheetOpen, setIsAltSheetOpen] = useState(false);
  const [showRestTimer, setShowRestTimer] = useState(false);
  const [restSecondsPreset, setRestSecondsPreset] = useState(120);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [workoutFinished, setWorkoutFinished] = useState(false);

  // Initialize or resume workout session
  useEffect(() => {
    const existing = WorkoutRepository.getActiveSession();
    if (existing && existing.workoutDayId === baseWorkoutDay.id && !existing.completed) {
      setActiveSession(existing);
      setSessionSeconds(existing.durationSeconds || 0);
    } else {
      // Build fresh session
      const initialLogs: Record<string, ExerciseLog> = {};
      baseWorkoutDay.exercises.forEach((ex) => {
        const lastPerf = WorkoutRepository.getLastPerformance(ex.id);
        const setLogs: SetLog[] = Array.from({ length: ex.sets }).map((_, i) => ({
          setNumber: i + 1,
          weightKg: lastPerf && lastPerf[i] ? lastPerf[i].weightKg : 20,
          reps: lastPerf && lastPerf[i] ? lastPerf[i].reps : ex.repMin || 10,
          completed: false,
          timestamp: new Date().toISOString()
        }));

        initialLogs[ex.id] = {
          exerciseId: ex.id,
          exerciseName: ex.name,
          sets: setLogs
        };
      });

      const newSession: WorkoutSessionLog = {
        id: `sess-${Date.now()}`,
        workoutDayId: baseWorkoutDay.id,
        day: baseWorkoutDay.day,
        title: baseWorkoutDay.title,
        date: new Date().toISOString().split("T")[0],
        startTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        durationSeconds: 0,
        completed: false,
        exerciseLogs: initialLogs
      };

      setActiveSession(newSession);
      WorkoutRepository.saveActiveSession(newSession);
    }
  }, [baseWorkoutDay]);

  // Overall workout session duration timer
  useEffect(() => {
    if (workoutFinished) return;
    const timer = setInterval(() => {
      setSessionSeconds((prev) => {
        const next = prev + 1;
        if (activeSession) {
          const updated = { ...activeSession, durationSeconds: next };
          WorkoutRepository.saveActiveSession(updated);
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeSession, workoutFinished]);

  if (!activeSession) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="animate-pulse text-lime-400 font-bold text-sm">Preparing Session...</div>
      </div>
    );
  }

  // Active Exercises array (can include substituted exercises)
  const currentExercisesList: Exercise[] = baseWorkoutDay.exercises.map((baseEx) => {
    const log = activeSession.exerciseLogs[baseEx.id];
    if (log && log.replacedWithId && log.replacedWithName) {
      return {
        ...baseEx,
        id: log.replacedWithId,
        name: log.replacedWithName
      };
    }
    return baseEx;
  });

  const totalExercises = currentExercisesList.length;
  const isCardioStep = currentExerciseIndex === totalExercises;
  const currentExercise = !isCardioStep ? currentExercisesList[currentExerciseIndex] : null;
  const currentLog = currentExercise ? activeSession.exerciseLogs[currentExercise.id] : null;

  const formatSessionTime = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    if (hrs > 0) {
      return `${hrs}:${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
    }
    return `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Set Logging Handlers
  const handleUpdateWeight = (setNum: number, delta: number) => {
    if (!currentExercise || !currentLog) return;
    const updatedSets = currentLog.sets.map((s) => {
      if (s.setNumber === setNum) {
        const newWeight = Math.max(0, parseFloat((s.weightKg + delta).toFixed(1)));
        return { ...s, weightKg: newWeight };
      }
      return s;
    });

    const updatedLog: ExerciseLog = { ...currentLog, sets: updatedSets };
    const updatedLogs = { ...activeSession.exerciseLogs, [currentExercise.id]: updatedLog };
    const updatedSession = { ...activeSession, exerciseLogs: updatedLogs };
    setActiveSession(updatedSession);
    WorkoutRepository.saveActiveSession(updatedSession);
  };

  const handleUpdateReps = (setNum: number, delta: number) => {
    if (!currentExercise || !currentLog) return;
    const updatedSets = currentLog.sets.map((s) => {
      if (s.setNumber === setNum) {
        const newReps = Math.max(1, s.reps + delta);
        return { ...s, reps: newReps };
      }
      return s;
    });

    const updatedLog: ExerciseLog = { ...currentLog, sets: updatedSets };
    const updatedLogs = { ...activeSession.exerciseLogs, [currentExercise.id]: updatedLog };
    const updatedSession = { ...activeSession, exerciseLogs: updatedLogs };
    setActiveSession(updatedSession);
    WorkoutRepository.saveActiveSession(updatedSession);
  };

  const handleToggleSetComplete = (setNum: number) => {
    if (!currentExercise || !currentLog) return;
    let setWasJustCompleted = false;

    const updatedSets = currentLog.sets.map((s) => {
      if (s.setNumber === setNum) {
        const nextState = !s.completed;
        if (nextState) setWasJustCompleted = true;
        return { ...s, completed: nextState };
      }
      return s;
    });

    const updatedLog: ExerciseLog = { ...currentLog, sets: updatedSets };
    const updatedLogs = { ...activeSession.exerciseLogs, [currentExercise.id]: updatedLog };
    const updatedSession = { ...activeSession, exerciseLogs: updatedLogs };
    setActiveSession(updatedSession);
    WorkoutRepository.saveActiveSession(updatedSession);

    // Auto start rest timer on completion
    if (setWasJustCompleted) {
      setRestSecondsPreset(currentExercise.restSeconds || 120);
      setShowRestTimer(true);
    }
  };

  // Alternative Selection Handler
  const handleSelectAlternative = (altExercise: Exercise) => {
    if (!currentExercise) return;
    const updatedLog: ExerciseLog = {
      exerciseId: currentExercise.id,
      exerciseName: currentExercise.name,
      replacedWithId: altExercise.id,
      replacedWithName: altExercise.name,
      sets: currentLog?.sets || []
    };

    const updatedLogs = { ...activeSession.exerciseLogs, [currentExercise.id]: updatedLog };
    const updatedSession = { ...activeSession, exerciseLogs: updatedLogs };
    setActiveSession(updatedSession);
    WorkoutRepository.saveActiveSession(updatedSession);
  };

  // Check progressive overload status
  const checkProgressiveOverload = () => {
    if (!currentExercise || !currentLog) return false;
    const maxRep = currentExercise.repMax || 12;
    const allCompleted = currentLog.sets.every((s) => s.completed);
    const hitMaxReps = currentLog.sets.every((s) => s.reps >= maxRep);
    return allCompleted && hitMaxReps;
  };

  // Complete Full Workout Session
  const handleFinishWorkout = () => {
    if (!activeSession) return;
    const completedSession: WorkoutSessionLog = {
      ...activeSession,
      completed: true,
      durationSeconds: sessionSeconds,
      endTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    WorkoutRepository.saveCompletedSession(completedSession);
    setWorkoutFinished(true);

    // Fire Celebration Confetti
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Ignored
    }
  };

  // Post-workout celebration screen
  if (workoutFinished) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 p-6 flex flex-col items-center justify-center text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-6 max-w-sm w-full">
          <div className="w-20 h-20 rounded-full bg-lime-400/20 text-lime-400 border border-lime-400/40 flex items-center justify-center mx-auto">
            <Trophy size={42} />
          </div>

          <div>
            <span className="text-xs font-bold text-lime-400 uppercase tracking-widest">Workout Completed!</span>
            <h1 className="text-2xl font-black text-slate-100 mt-1">{baseWorkoutDay.title}</h1>
            <p className="text-xs text-slate-400 mt-1">{baseWorkoutDay.subtitle}</p>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center text-xs border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Total Duration</span>
              <span className="font-bold text-lime-300">{formatSessionTime(sessionSeconds)}</span>
            </div>
            <div className="flex justify-between items-center text-xs border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Exercises Logged</span>
              <span className="font-bold text-slate-200">{totalExercises} Exercises</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Body Recomp Goal</span>
              <span className="font-semibold text-sky-400">Progress Saved ✓</span>
            </div>
          </div>

          <button
            onClick={() => navigate("/")}
            className="w-full py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-extrabold text-sm transition-all shadow-lg shadow-lime-400/20"
          >
            Return to Today Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-36 safe-bottom flex flex-col max-w-lg mx-auto">
      {/* Sticky Workout Session Top Header */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg bg-slate-800/80 text-slate-400 hover:text-white transition-colors"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="text-center">
          <div className="text-[10px] font-bold uppercase tracking-widest text-lime-400">
            {baseWorkoutDay.day} • {baseWorkoutDay.title}
          </div>
          <div className="text-xs font-semibold text-slate-300">
            {isCardioStep ? "Cardio Step" : `Exercise ${currentExerciseIndex + 1} of ${totalExercises}`}
          </div>
        </div>

        {/* Live Session Timer */}
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-mono text-xs font-bold border border-slate-700">
          <Clock size={13} className="text-lime-400" />
          <span>{formatSessionTime(sessionSeconds)}</span>
        </div>
      </header>

      {/* Progress Bar across exercises */}
      <div className="w-full h-1 bg-slate-850">
        <div
          className="h-full bg-lime-400 transition-all duration-300"
          style={{ width: `${((currentExerciseIndex + (isCardioStep ? 1 : 0.5)) / (totalExercises + 1)) * 100}%` }}
        />
      </div>

      {/* Main Content Area */}
      <main className="p-4 space-y-4 flex-1">
        {/* CARDIO STEP */}
        {isCardioStep ? (
          <div className="space-y-4">
            {baseWorkoutDay.cardio && (
              <CardioCard
                cardio={baseWorkoutDay.cardio}
                onCompleteCardio={() => {
                  const updated = { ...activeSession, cardioCompleted: true };
                  setActiveSession(updated);
                  WorkoutRepository.saveActiveSession(updated);
                }}
                isCompleted={activeSession.cardioCompleted}
              />
            )}

            <button
              onClick={handleFinishWorkout}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-lime-400 to-emerald-400 hover:from-lime-300 hover:to-emerald-300 text-slate-950 font-black text-base shadow-xl shadow-lime-400/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <Trophy size={20} /> Finish & Save Workout
            </button>
          </div>
        ) : (
          /* RESISTANCE EXERCISE STEP */
          currentExercise && (
            <div className="space-y-4">
              {/* Exercise Animation Display */}
              <ExerciseAnimation
                exerciseId={currentExercise.id}
                animationType={currentExercise.animationType}
                exerciseName={currentExercise.name}
              />

              {/* Title & Prescription */}
              <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-100">{currentExercise.name}</h2>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-bold text-lime-400">{currentExercise.primaryMuscles.join(" • ")}</span>
                      <span className="text-xs text-slate-500">•</span>
                      <span className="text-xs text-slate-400">
                        {currentExercise.sets} SETS × {currentExercise.repMin}–{currentExercise.repMax} REPS
                      </span>
                    </div>
                  </div>
                </div>

                {/* Form & Alternatives Action Bar */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => setIsFormSheetOpen(true)}
                    className="py-2 px-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-700/60"
                  >
                    <BookOpen size={14} className="text-sky-400" /> Form Guide
                  </button>

                  <button
                    onClick={() => setIsAltSheetOpen(true)}
                    className="py-2 px-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-700/60"
                  >
                    <Shuffle size={14} className="text-lime-400" /> Alternatives
                  </button>
                </div>
              </div>

              {/* Rest Timer Modal / Card when active */}
              {showRestTimer && (
                <RestTimer
                  initialSeconds={restSecondsPreset}
                  onComplete={() => setShowRestTimer(false)}
                  onSkip={() => setShowRestTimer(false)}
                />
              )}

              {/* Progressive Overload Alert if Top Reps Hit */}
              {checkProgressiveOverload() && (
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-lime-950/80 to-emerald-950/80 border border-lime-400/50 flex items-start gap-3 shadow-lg">
                  <Sparkles size={20} className="text-lime-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-extrabold text-lime-300 block mb-0.5">READY TO PROGRESS!</span>
                    <span className="text-slate-200 leading-snug">
                      You hit the top of your rep range with full completion! Consider a small 1–2.5kg weight increase next session while keeping clean form.
                    </span>
                  </div>
                </div>
              )}

              {/* SET LOGGING TRACKER */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
                  <span>Prescribed Sets</span>
                  <span>Target Rest: {Math.round(currentExercise.restSeconds / 60)} Min</span>
                </div>

                {currentLog?.sets.map((set) => {
                  const lastPerf = WorkoutRepository.getLastPerformance(currentExercise.id);
                  const prevSetText = lastPerf && lastPerf[set.setNumber - 1]
                    ? `${lastPerf[set.setNumber - 1].weightKg}kg × ${lastPerf[set.setNumber - 1].reps}`
                    : "First Time";

                  return (
                    <div
                      key={set.setNumber}
                      className={`p-3.5 rounded-2xl border transition-all flex flex-col gap-2.5 ${
                        set.completed
                          ? "bg-slate-900/90 border-emerald-500/40"
                          : "glass-card border-slate-800"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-slate-800 text-lime-400 flex items-center justify-center font-black text-xs border border-slate-700">
                            {set.setNumber}
                          </span>
                          <span className="text-xs font-bold text-slate-200">Set {set.setNumber}</span>
                        </div>

                        <span className="text-[11px] text-slate-400 font-medium">
                          Last: <span className="text-slate-300 font-semibold">{prevSetText}</span>
                        </span>
                      </div>

                      {/* Weight & Rep Controls */}
                      <div className="grid grid-cols-2 gap-3 items-center">
                        {/* Weight Control */}
                        <div className="flex items-center justify-between bg-slate-950/80 rounded-xl p-1.5 border border-slate-800">
                          <button
                            onClick={() => handleUpdateWeight(set.setNumber, -2.5)}
                            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <div className="text-center">
                            <span className="text-sm font-extrabold text-white font-mono">{set.weightKg}</span>
                            <span className="text-[10px] text-slate-400 font-bold ml-0.5">KG</span>
                          </div>
                          <button
                            onClick={() => handleUpdateWeight(set.setNumber, 2.5)}
                            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Reps Control */}
                        <div className="flex items-center justify-between bg-slate-950/80 rounded-xl p-1.5 border border-slate-800">
                          <button
                            onClick={() => handleUpdateReps(set.setNumber, -1)}
                            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <div className="text-center">
                            <span className="text-sm font-extrabold text-white font-mono">{set.reps}</span>
                            <span className="text-[10px] text-slate-400 font-bold ml-0.5">REPS</span>
                          </div>
                          <button
                            onClick={() => handleUpdateReps(set.setNumber, 1)}
                            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Set Complete Button */}
                      <button
                        onClick={() => handleToggleSetComplete(set.setNumber)}
                        className={`w-full py-2.5 rounded-xl font-extrabold text-xs transition-all flex items-center justify-center gap-2 ${
                          set.completed
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "bg-lime-400 hover:bg-lime-300 text-slate-950 shadow-md shadow-lime-400/10"
                        }`}
                      >
                        {set.completed ? (
                          <>
                            <CheckCircle2 size={15} /> Completed ✓
                          </>
                        ) : (
                          <>Log Set {set.setNumber} Complete</>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )
        )}

        {/* Dedicated Bottom Clearance Spacer for Floating Controls & Navbar */}
        <div className="h-44 w-full shrink-0" aria-hidden="true" />
      </main>

      {/* Bottom Floating Exercise Navigation Bar */}
      <div className="fixed bottom-20 left-4 right-4 max-w-sm mx-auto bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-2.5 shadow-2xl flex items-center justify-between z-30">
        <button
          onClick={() => setCurrentExerciseIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentExerciseIndex === 0}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
            currentExerciseIndex === 0
              ? "opacity-40 text-slate-600 cursor-not-allowed"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          <ChevronLeft size={16} /> Prev
        </button>

        <div className="text-xs font-bold text-slate-400">
          {isCardioStep ? "Cardio" : `${currentExerciseIndex + 1} / ${totalExercises}`}
        </div>

        <button
          onClick={() => setCurrentExerciseIndex((prev) => Math.min(totalExercises, prev + 1))}
          disabled={isCardioStep}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
            isCardioStep
              ? "opacity-40 text-slate-600 cursor-not-allowed"
              : "bg-lime-400 text-slate-950 hover:bg-lime-300 shadow-md"
          }`}
        >
          Next <ChevronRight size={16} />
        </button>
      </div>

      {/* Slide Sheets */}
      <ExerciseFormGuideSheet
        exercise={currentExercise}
        isOpen={isFormSheetOpen}
        onClose={() => setIsFormSheetOpen(false)}
      />

      <ExerciseAlternativesSheet
        exercise={currentExercise}
        isOpen={isAltSheetOpen}
        onClose={() => setIsAltSheetOpen(false)}
        onSelectAlternative={handleSelectAlternative}
        currentActiveExerciseId={currentExercise?.id}
      />
    </div>
  );
};
