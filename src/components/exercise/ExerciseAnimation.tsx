import React, { useState } from "react";
import { Play, Pause, RotateCcw, Gauge, Image as ImageIcon } from "lucide-react";
import { getExerciseGifUrl } from "../../data/exerciseGifs";

interface ExerciseAnimationProps {
  exerciseId: string;
  animationType?: string;
  exerciseName: string;
}

export const ExerciseAnimation: React.FC<ExerciseAnimationProps> = ({
  exerciseId,
  exerciseName
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isSlowMotion, setIsSlowMotion] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const gifUrl = getExerciseGifUrl(exerciseId);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden glass-card border border-slate-800 bg-slate-950 p-3 shadow-xl">
      {/* GymVisual Animated GIF Container */}
      <div className="relative flex justify-center items-center h-52 sm:h-64 w-full bg-slate-900/90 rounded-xl overflow-hidden border border-slate-800/80">
        {/* Loading Spinner */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 z-20 backdrop-blur-xs">
            <div className="w-8 h-8 rounded-full border-2 border-lime-400 border-t-transparent animate-spin mb-2" />
            <span className="text-[11px] font-semibold text-slate-400">Loading GymVisual Animation...</span>
          </div>
        )}

        {/* Fallback error state */}
        {hasError ? (
          <div className="flex flex-col items-center justify-center p-4 text-center text-slate-400 space-y-2">
            <ImageIcon size={32} className="text-slate-600" />
            <span className="text-xs font-semibold">Demonstration GIF preview unavailable</span>
          </div>
        ) : (
          <div className="relative w-full h-full flex items-center justify-center p-2">
            <img
              key={`${gifUrl}-${isPlaying ? "play" : "pause"}-${isSlowMotion ? "slow" : "norm"}`}
              src={isPlaying ? gifUrl : `${gifUrl}&paused=true`}
              alt={`${exerciseName} Demonstration GIF`}
              onLoad={() => setIsLoading(false)}
              onError={() => {
                setIsLoading(false);
                setHasError(true);
              }}
              className={`max-h-full max-w-full object-contain filter drop-shadow-md rounded-lg transition-all duration-300 ${
                isSlowMotion ? "brightness-105 scale-[0.98]" : "brightness-100 scale-100"
              }`}
              style={{
                filter: isPlaying ? "none" : "grayscale(40%) opacity(0.85)"
              }}
            />
          </div>
        )}

        {/* Badge Indicator */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/90 border border-slate-700/80 backdrop-blur-md z-10 shadow-md">
          <span className={`w-2 h-2 rounded-full ${isPlaying ? "bg-lime-400 animate-pulse" : "bg-amber-400"}`} />
          <span className="text-[10px] font-extrabold tracking-wider text-slate-200 uppercase">
            {isPlaying ? (isSlowMotion ? "0.5× Slow Mo" : "GymVisual GIF") : "Paused"}
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between mt-2.5 px-1">
        <div className="text-xs font-bold text-slate-300 truncate max-w-[55%]">
          {exerciseName}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Slow motion simulation toggle */}
          <button
            onClick={() => setIsSlowMotion(!isSlowMotion)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
              isSlowMotion
                ? "bg-lime-400/20 text-lime-300 border border-lime-400/40"
                : "bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
            title="Toggle 0.5x Slow Motion"
          >
            <Gauge size={13} />
            <span>{isSlowMotion ? "0.5×" : "1×"}</span>
          </button>

          {/* Pause / Play */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            title={isPlaying ? "Pause GIF" : "Play GIF"}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          </button>

          {/* Replay */}
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeout(() => setIsPlaying(true), 100);
            }}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            title="Replay GIF"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
