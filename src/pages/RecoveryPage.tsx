import React from "react";
import { useNavigate } from "react-router-dom";
import { HeartHandshake, Droplets, Moon, Activity, Footprints, ChevronLeft, ShieldCheck } from "lucide-react";
import { WORKOUT_DAYS } from "../data/workouts";

export const RecoveryPage: React.FC = () => {
  const navigate = useNavigate();
  const recoveryData = WORKOUT_DAYS["Sunday"].recovery;

  if (!recoveryData) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-36 safe-bottom max-w-lg mx-auto p-4 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <ChevronLeft size={20} />
        </button>

        <span className="text-xs font-bold text-sky-400 uppercase tracking-widest bg-sky-950/60 px-3 py-1 rounded-full border border-sky-800">
          SUNDAY RECOVERY PROTOCOL
        </span>

        <div className="w-9 h-9" />
      </div>

      {/* Hero Banner */}
      <div className="rounded-3xl glass-card border border-sky-400/30 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 p-6 text-center space-y-3 relative overflow-hidden">
        <div className="w-16 h-16 rounded-full bg-sky-400/10 text-sky-400 border border-sky-400/30 flex items-center justify-center mx-auto mb-2">
          <HeartHandshake size={32} />
        </div>

        <h1 className="text-2xl font-black text-slate-100">RECOVERY IS PROGRESS</h1>
        <p className="text-xs text-slate-300 leading-relaxed max-w-xs mx-auto">
          {recoveryData.message}
        </p>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-semibold">
          <ShieldCheck size={14} />
          <span>No Resistance Training Prescribed Today</span>
        </div>
      </div>

      {/* Suggested Outdoor Activity */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 text-emerald-400 border border-emerald-800 flex items-center justify-center shrink-0">
          <Footprints size={24} />
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Light Active Recovery</span>
          <div className="text-sm font-bold text-slate-100">{recoveryData.walkMinutes}</div>
          <div className="text-xs text-slate-400 mt-0.5">Clears leg soreness and boosts metabolic circulation.</div>
        </div>
      </div>

      {/* 4 Pillars of Recovery */}
      <div className="space-y-2.5">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Core Recovery Targets</div>

        <div className="grid grid-cols-2 gap-3">
          {/* Hydration */}
          <div className="glass-card p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <Droplets className="text-sky-400" size={20} />
            <div className="text-[10px] uppercase font-bold text-slate-400">Hydration Target</div>
            <div className="text-xs font-extrabold text-slate-200">{recoveryData.targets.hydration}</div>
          </div>

          {/* Protein */}
          <div className="glass-card p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <Activity className="text-lime-400" size={20} />
            <div className="text-[10px] uppercase font-bold text-slate-400">Protein Target</div>
            <div className="text-xs font-extrabold text-slate-200">{recoveryData.targets.protein}</div>
          </div>

          {/* Sleep */}
          <div className="glass-card p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <Moon className="text-indigo-400" size={20} />
            <div className="text-[10px] uppercase font-bold text-slate-400">Sleep Target</div>
            <div className="text-xs font-extrabold text-slate-200">{recoveryData.targets.sleep}</div>
          </div>

          {/* Mobility */}
          <div className="glass-card p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <HeartHandshake className="text-orange-400" size={20} />
            <div className="text-[10px] uppercase font-bold text-slate-400">Mobility Session</div>
            <div className="text-xs font-extrabold text-slate-200">{recoveryData.targets.mobility}</div>
          </div>
        </div>
      </div>

      <button
        onClick={() => navigate("/")}
        className="w-full py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors"
      >
        Return to Home Dashboard
      </button>
    </div>
  );
};
