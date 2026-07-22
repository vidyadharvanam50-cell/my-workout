import React, { useEffect, useState } from "react";
import { Play, Pause, Flame, Heart, Info, CheckCircle } from "lucide-react";
import type { CardioSession } from "../../types/workout";

interface CardioCardProps {
  cardio: CardioSession;
  onCompleteCardio?: () => void;
  isCompleted?: boolean;
}

export const CardioCard: React.FC<CardioCardProps> = ({
  cardio,
  onCompleteCardio,
  isCompleted = false
}) => {
  const [timerSeconds, setTimerSeconds] = useState(cardio.durationMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else if (timerSeconds === 0 && isRunning) {
      setIsRunning(false);
      if (onCompleteCardio) onCompleteCardio();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timerSeconds, onCompleteCardio]);

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="w-full rounded-2xl glass-card border border-orange-500/30 bg-slate-900/90 p-4 shadow-xl flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <Flame size={15} />
            <span>Post-Lift Cardio Protocol</span>
          </div>
          <h3 className="text-lg font-bold text-slate-100">{cardio.name}</h3>
        </div>

        {isCompleted ? (
          <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 flex items-center gap-1">
            <CheckCircle size={14} /> Completed
          </span>
        ) : (
          <span className="px-2.5 py-1 rounded-lg bg-orange-950/60 text-orange-300 text-xs font-bold border border-orange-800/60">
            {cardio.durationMinutes} MIN
          </span>
        )}
      </div>

      {/* Suggested Parameters Bar */}
      <div className="grid grid-cols-3 gap-2 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
        {cardio.speedRangeKmH && (
          <div className="text-center">
            <div className="text-[10px] uppercase font-bold text-slate-400">Target Speed</div>
            <div className="text-xs font-bold text-orange-400 mt-0.5">{cardio.speedRangeKmH}</div>
          </div>
        )}
        {cardio.inclineRangePercent && (
          <div className="text-center border-x border-slate-800">
            <div className="text-[10px] uppercase font-bold text-slate-400">Incline Grade</div>
            <div className="text-xs font-bold text-orange-400 mt-0.5">{cardio.inclineRangePercent}</div>
          </div>
        )}
        <div className="text-center">
          <div className="text-[10px] uppercase font-bold text-slate-400">Target Zone</div>
          <div className="text-xs font-bold text-slate-200 mt-0.5">{cardio.intensity}</div>
        </div>
      </div>

      {/* Live Cardio Timer */}
      <div className="bg-slate-950/90 rounded-xl p-4 border border-slate-800 flex flex-col items-center justify-center">
        <div className="text-[11px] uppercase font-bold tracking-wider text-slate-400 mb-1 flex items-center gap-1">
          <Heart size={13} className="text-red-500 animate-pulse" />
          <span>Cardio Session Timer</span>
        </div>

        <div className="text-4xl font-extrabold text-orange-400 font-mono tracking-tight my-1">
          {formatTimer(timerSeconds)}
        </div>

        <div className="text-xs text-slate-400 mb-3">
          Elapsed: {formatTimer(elapsedSeconds)}
        </div>

        <div className="flex items-center gap-2 w-full">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors ${
              isRunning
                ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                : "bg-orange-500 hover:bg-orange-400 text-slate-950 shadow-md shadow-orange-500/20"
            }`}
          >
            {isRunning ? (
              <>
                <Pause size={14} /> Pause Cardio
              </>
            ) : (
              <>
                <Play size={14} /> {elapsedSeconds > 0 ? "Resume Cardio" : "Start Cardio Session"}
              </>
            )}
          </button>

          {onCompleteCardio && (
            <button
              onClick={onCompleteCardio}
              className="px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-xs border border-emerald-500/40 transition-colors"
            >
              Mark Done
            </button>
          )}
        </div>
      </div>

      {/* Technique & Form Cues */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Cardio Form & Posture Cues</div>
        <div className="space-y-1.5">
          {cardio.cues.map((cue, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/40 p-2 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
              <span>{cue}</span>
            </div>
          ))}
        </div>
      </div>

      {/* How Should This Feel? */}
      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-2.5">
        <Info size={16} className="text-sky-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300">
          <span className="font-bold text-slate-100 block mb-0.5">How Should This Feel?</span>
          {cardio.feelDescription}
        </div>
      </div>
    </div>
  );
};
