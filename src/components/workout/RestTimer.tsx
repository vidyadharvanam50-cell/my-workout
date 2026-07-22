import React, { useEffect, useState } from "react";
import { Play, Pause, Plus, SkipForward, Bell, Volume2, VolumeX } from "lucide-react";
import { WorkoutRepository } from "../../services/workoutRepository";

interface RestTimerProps {
  initialSeconds: number;
  onComplete: () => void;
  onSkip: () => void;
}

export const RestTimer: React.FC<RestTimerProps> = ({
  initialSeconds,
  onComplete,
  onSkip
}) => {
  const [totalSeconds, setTotalSeconds] = useState(initialSeconds);
  const [remainingSeconds, setRemainingSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(true);

  const settings = WorkoutRepository.getSettings();
  const [soundEnabled, setSoundEnabled] = useState(settings.audioChimeEnabled);

  // Countdown Interval Effect
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && remainingSeconds > 0) {
      interval = setInterval(() => {
        setRemainingSeconds((prev) => prev - 1);
      }, 1000);
    } else if (remainingSeconds === 0 && isActive) {
      setIsActive(false);
      triggerTimerCompletion();
      onComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, remainingSeconds, onComplete]);

  // Audio & Haptic Chime using Web Audio API
  const triggerTimerCompletion = () => {
    // Haptic vibration
    if (settings.hapticFeedbackEnabled && typeof window !== "undefined" && "navigator" in window && navigator.vibrate) {
      try {
        navigator.vibrate([150, 80, 150, 80, 300]);
      } catch (e) {
        // Ignored if browser prevents vibration
      }
    }

    // Gentle Pleasant Web Audio Chime
    if (soundEnabled && typeof window !== "undefined") {
      try {
        const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const now = ctx.currentTime;

        // Two-tone bell
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(587.33, now); // D5
        osc1.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5

        gain1.gain.setValueAtTime(0.3, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

        osc1.connect(gain1);
        gain1.connect(ctx.destination);

        osc1.start(now);
        osc1.stop(now + 1.2);
      } catch (e) {
        console.error("Audio chime error", e);
      }
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const progressPercent = Math.max(0, Math.min(100, ((totalSeconds - remainingSeconds) / totalSeconds) * 100));

  const handleAdd30Sec = () => {
    setTotalSeconds((prev) => prev + 30);
    setRemainingSeconds((prev) => prev + 30);
  };

  const handlePresetChange = (seconds: number) => {
    setTotalSeconds(seconds);
    setRemainingSeconds(seconds);
    setIsActive(true);
  };

  return (
    <div className="w-full rounded-2xl glass-card border border-lime-400/30 bg-slate-900/95 p-4 shadow-xl flex flex-col items-center">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
        <div className="flex items-center gap-1.5 text-lime-400 font-bold">
          <Bell size={15} className="animate-bounce" />
          <span>Rest Recovery Timer</span>
        </div>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="text-slate-400 hover:text-slate-200 transition-colors p-1"
          title="Toggle Chime Sound"
        >
          {soundEnabled ? <Volume2 size={16} className="text-lime-400" /> : <VolumeX size={16} />}
        </button>
      </div>

      {/* SVG Circular Timer */}
      <div className="relative w-36 h-36 flex items-center justify-center my-1">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke="currentColor"
            strokeWidth="8"
            className="text-slate-800"
            fill="transparent"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke="currentColor"
            strokeWidth="8"
            className="text-lime-400 transition-all duration-300 ease-linear"
            fill="transparent"
            strokeDasharray={263.89}
            strokeDashoffset={263.89 - (263.89 * progressPercent) / 100}
            strokeLinecap="round"
          />
        </svg>

        {/* Time Remaining Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold text-white tracking-tight font-mono">
            {formatTime(remainingSeconds)}
          </span>
          <span className="text-[10px] text-slate-400 uppercase font-semibold mt-0.5">
            {isActive ? "Resting..." : "Ready!"}
          </span>
        </div>
      </div>

      {/* Preset Pills */}
      <div className="flex items-center gap-1.5 my-3">
        {[60, 90, 120, 180].map((secs) => (
          <button
            key={secs}
            onClick={() => handlePresetChange(secs)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              totalSeconds === secs
                ? "bg-lime-400 text-slate-950 font-bold"
                : "bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            {secs < 60 ? `${secs}s` : `${secs / 60}m`}
          </button>
        ))}
      </div>

      {/* Action Controls */}
      <div className="w-full grid grid-cols-3 gap-2 mt-1">
        {/* Pause / Resume */}
        <button
          onClick={() => setIsActive(!isActive)}
          className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
        >
          {isActive ? (
            <>
              <Pause size={14} /> Pause
            </>
          ) : (
            <>
              <Play size={14} /> Resume
            </>
          )}
        </button>

        {/* +30 Sec */}
        <button
          onClick={handleAdd30Sec}
          className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-lime-400 font-bold text-xs flex items-center justify-center gap-1 transition-colors"
        >
          <Plus size={14} /> +30s
        </button>

        {/* Skip Rest */}
        <button
          onClick={onSkip}
          className="py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1 transition-colors shadow-md"
        >
          <SkipForward size={14} /> Skip
        </button>
      </div>
    </div>
  );
};
