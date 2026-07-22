import React from "react";
import { useNavigate } from "react-router-dom";
import { Play, Clock, Dumbbell, Flame, CheckCircle, HeartHandshake } from "lucide-react";
import { WORKOUT_DAYS } from "../data/workouts";
import type { DayOfWeek } from "../types/workout";
import { WorkoutRepository } from "../services/workoutRepository";

export const WorkoutPage: React.FC = () => {
  const navigate = useNavigate();
  const history = WorkoutRepository.getSessionHistory();

  const daysOrder: DayOfWeek[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const daysOfWeekMap: DayOfWeek[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const todayDayName = daysOfWeekMap[new Date().getDay()];

  const completedDaysSet = new Set(history.map((h) => h.day));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-36 safe-bottom max-w-lg mx-auto p-4 space-y-4">
      {/* Header */}
      <div className="pt-2">
        <span className="text-[11px] font-extrabold tracking-widest text-lime-400 uppercase">
          PROGRAM OVERVIEW
        </span>
        <h1 className="text-2xl font-black text-slate-100 tracking-tight mt-0.5">WEEKLY WORKOUT PLAN</h1>
        <p className="text-xs text-slate-400">Push / Pull / Legs repeated twice weekly + Recovery</p>
      </div>

      {/* 7 Days List */}
      <div className="space-y-3.5">
        {daysOrder.map((dayName) => {
          const workout = WORKOUT_DAYS[dayName];
          const isToday = dayName === todayDayName;
          const isCompleted = completedDaysSet.has(dayName);
          const isRecovery = dayName === "Sunday";

          return (
            <div
              key={dayName}
              onClick={() => {
                if (isRecovery) {
                  navigate("/workout/recovery");
                } else {
                  navigate(`/workout/session/${dayName.toLowerCase()}`);
                }
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                isToday
                  ? "glass-card border-lime-400/60 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 shadow-xl shadow-lime-400/5"
                  : isCompleted
                  ? "bg-slate-900/60 border-emerald-500/40"
                  : isRecovery
                  ? "bg-slate-900/40 border-sky-500/30"
                  : "glass-card border-slate-800/80 hover:border-slate-700"
              }`}
            >
              {/* Day & State Badge */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-black uppercase tracking-wider ${isToday ? "text-lime-400" : "text-slate-400"}`}>
                    {dayName}
                  </span>
                  {isToday && (
                    <span className="px-2 py-0.5 rounded-full bg-lime-400 text-slate-950 font-black text-[10px] uppercase">
                      TODAY
                    </span>
                  )}
                </div>

                {isCompleted ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1">
                    <CheckCircle size={12} /> Completed
                  </span>
                ) : isRecovery ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-bold flex items-center gap-1">
                    <HeartHandshake size={12} /> Recovery
                  </span>
                ) : (
                  <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                    <Clock size={12} /> ~{workout.estimatedMinutes}m
                  </span>
                )}
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-0.5">
                <h3 className="text-base font-extrabold text-slate-100">{workout.title}</h3>
                <p className="text-xs font-semibold text-lime-400/90">{workout.subtitle}</p>
              </div>

              {/* Meta details bar */}
              {!isRecovery && (
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                  <div className="flex items-center gap-1">
                    <Dumbbell size={13} className="text-sky-400" />
                    <span>{workout.exercises.length} Exercises</span>
                  </div>
                  {workout.cardio && (
                    <div className="flex items-center gap-1">
                      <Flame size={13} className="text-orange-400" />
                      <span>{workout.cardio.name}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Action arrow button */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <button className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-lime-400 hover:text-slate-950 transition-colors">
                  <Play size={14} className="fill-current ml-0.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dedicated Bottom Clearance Spacer for Floating Navbar */}
      <div className="h-32 w-full shrink-0" aria-hidden="true" />
    </div>
  );
};
