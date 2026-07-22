import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Play, Flame, TrendingDown, Check, ArrowUpRight, Zap } from "lucide-react";
import { WORKOUT_DAYS } from "../data/workouts";
import type { DayOfWeek, WorkoutSessionLog } from "../types/workout";
import { WorkoutRepository } from "../services/workoutRepository";
import { ProgressRepository } from "../services/progressRepository";

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [activeSession, setActiveSession] = useState<WorkoutSessionLog | null>(null);
  const profile = ProgressRepository.getProfile();
  const history = WorkoutRepository.getSessionHistory();

  // Detect day of week automatically
  const daysOfWeekMap: DayOfWeek[] = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
  const todayDayName = daysOfWeekMap[new Date().getDay()];
  const todayWorkout = WORKOUT_DAYS[todayDayName] || WORKOUT_DAYS["Monday"];

  useEffect(() => {
    const session = WorkoutRepository.getActiveSession();
    if (session && !session.completed) {
      setActiveSession(session);
    }
  }, []);

  // Time-of-day greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "GOOD MORNING";
    if (hour < 18) return "GOOD AFTERNOON";
    return "GOOD EVENING";
  };

  const totalLost = (profile.startWeightKg - profile.currentWeightKg).toFixed(1);

  // Calculate weekly checkmarks
  const getWeeklyStatus = () => {
    const weekDays: { day: DayOfWeek; short: string; isToday: boolean; isCompleted: boolean }[] = [
      { day: "Monday", short: "MON", isToday: todayDayName === "Monday", isCompleted: false },
      { day: "Tuesday", short: "TUE", isToday: todayDayName === "Tuesday", isCompleted: false },
      { day: "Wednesday", short: "WED", isToday: todayDayName === "Wednesday", isCompleted: false },
      { day: "Thursday", short: "THU", isToday: todayDayName === "Thursday", isCompleted: false },
      { day: "Friday", short: "FRI", isToday: todayDayName === "Friday", isCompleted: false },
      { day: "Saturday", short: "SAT", isToday: todayDayName === "Saturday", isCompleted: false },
      { day: "Sunday", short: "SUN", isToday: todayDayName === "Sunday", isCompleted: false }
    ];

    // Check if session completed for these days
    const completedDaysSet = new Set(history.map((h) => h.day));
    return weekDays.map((d) => ({
      ...d,
      isCompleted: completedDaysSet.has(d.day)
    }));
  };

  const weeklyDays = getWeeklyStatus();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-36 safe-bottom max-w-lg mx-auto p-4 space-y-5">
      {/* Header Greeting */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <span className="text-[11px] font-extrabold tracking-widest text-lime-400 uppercase">
            {getGreeting()} • {profile.name}
          </span>
          <h1 className="text-2xl font-black text-slate-100 tracking-tight mt-0.5">READY TO TRAIN?</h1>
        </div>

        <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center font-black text-sm text-lime-400">
          AR
        </div>
      </div>

      {/* Interrupted Workout Resume Banner */}
      {activeSession && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950 to-orange-950 border border-amber-500/50 shadow-xl flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-amber-400 text-xs font-extrabold uppercase">
              <Zap size={14} className="animate-bounce" /> Unfinished Session
            </div>
            <div className="text-sm font-bold text-slate-100 mt-0.5">{activeSession.title}</div>
            <div className="text-xs text-slate-400">Started at {activeSession.startTime}</div>
          </div>

          <button
            onClick={() => navigate(`/workout/session/${activeSession.day.toLowerCase()}`)}
            className="px-4 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs shadow-md hover:bg-amber-300 transition-colors"
          >
            RESUME
          </button>
        </div>
      )}

      {/* TODAY WORKOUT HERO CARD */}
      <div className="relative rounded-3xl glass-card border border-lime-400/30 bg-gradient-to-b from-slate-900 to-slate-950 p-5 shadow-2xl overflow-hidden">
        {/* Glow backdrop accent */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-lime-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between mb-3">
          <span className="px-3 py-1 rounded-full bg-lime-400/20 text-lime-300 text-xs font-bold border border-lime-400/30 uppercase tracking-wider">
            TODAY'S PROGRAM
          </span>
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
            ~{todayWorkout.estimatedMinutes} MIN TOTAL
          </span>
        </div>

        <div className="space-y-1 mb-4">
          <div className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">{todayWorkout.day}</div>
          <h2 className="text-2xl font-black text-slate-100">{todayWorkout.title}</h2>
          <p className="text-sm font-semibold text-lime-400">{todayWorkout.subtitle}</p>
        </div>

        {/* Workout quick breakdown */}
        <div className="grid grid-cols-3 gap-2 bg-slate-950/80 p-3 rounded-2xl border border-slate-800/80 mb-5">
          <div className="text-center">
            <div className="text-[10px] uppercase font-bold text-slate-400">Exercises</div>
            <div className="text-sm font-extrabold text-slate-200 mt-0.5">{todayWorkout.exercises.length}</div>
          </div>
          <div className="text-center border-x border-slate-800">
            <div className="text-[10px] uppercase font-bold text-slate-400">Lifting</div>
            <div className="text-sm font-extrabold text-slate-200 mt-0.5">{todayWorkout.weightTrainingMinutes}m</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] uppercase font-bold text-slate-400">Cardio</div>
            <div className="text-sm font-extrabold text-orange-400 mt-0.5">{todayWorkout.cardioMinutes}m</div>
          </div>
        </div>

        {/* Primary CTA */}
        <button
          onClick={() => navigate(`/workout/session/${todayWorkout.day.toLowerCase()}`)}
          className="w-full py-4 rounded-2xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-base transition-all shadow-xl shadow-lime-400/20 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <Play size={20} className="fill-slate-950" /> START WORKOUT NOW
        </button>
      </div>

      {/* WEEKLY PROGRESS STREAK TRACKER */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
          <span>Weekly Schedule Streak</span>
          <span className="text-lime-400">6-Day PPL Split</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {weeklyDays.map((w) => (
            <div
              key={w.day}
              className={`flex flex-col items-center p-2 rounded-xl border text-center transition-all ${
                w.isToday
                  ? "bg-slate-800 border-lime-400/80 shadow-md shadow-lime-400/10"
                  : w.isCompleted
                  ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
                  : "bg-slate-950/60 border-slate-800 text-slate-500"
              }`}
            >
              <span className="text-[10px] font-extrabold">{w.short}</span>
              <div className="mt-1 flex items-center justify-center">
                {w.day === "Sunday" ? (
                  <span className="text-[9px] font-bold text-sky-400">REST</span>
                ) : w.isCompleted ? (
                  <Check size={14} className="text-emerald-400" />
                ) : w.isToday ? (
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RECOMPOSITION BODY STATS CARD */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-300 uppercase tracking-wider">
            <Flame className="text-orange-400" size={16} />
            <span>Body Recomposition Progress</span>
          </div>
          <button
            onClick={() => navigate("/progress")}
            className="text-xs text-sky-400 font-bold hover:underline flex items-center gap-0.5"
          >
            Details <ArrowUpRight size={13} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">Current</div>
            <div className="text-base font-extrabold text-white mt-0.5">{profile.currentWeightKg} <span className="text-xs text-slate-400">kg</span></div>
          </div>
          <div className="border-x border-slate-800 px-2">
            <div className="text-[10px] font-bold text-slate-400 uppercase">Starting</div>
            <div className="text-base font-extrabold text-slate-300 mt-0.5">{profile.startWeightKg} <span className="text-xs text-slate-400">kg</span></div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">Total Fat Lost</div>
            <div className="text-base font-extrabold text-emerald-400 mt-0.5 flex items-center gap-0.5">
              <TrendingDown size={15} /> -{totalLost} <span className="text-xs">kg</span>
            </div>
          </div>
        </div>

        {/* Milestone Indicator */}
        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-400 font-medium">Next Recomp Milestone:</span>
          <span className="font-extrabold text-lime-400 bg-lime-400/10 px-2.5 py-1 rounded-md border border-lime-400/30">
            {profile.targetMilestoneKg} KG Target
          </span>
        </div>
      </div>

      {/* Dedicated Bottom Clearance Spacer for Floating Navbar */}
      <div className="h-32 w-full shrink-0" aria-hidden="true" />
    </div>
  );
};
