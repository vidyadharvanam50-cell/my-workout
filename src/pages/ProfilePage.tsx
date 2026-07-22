import React, { useState } from "react";
import { Bell, Volume2, Smartphone, ShieldCheck, RefreshCw, Check, Flame } from "lucide-react";
import { ProgressRepository } from "../services/progressRepository";
import { WorkoutRepository } from "../services/workoutRepository";
import type { AppSettings } from "../types/workout";

export const ProfilePage: React.FC = () => {
  const profile = ProgressRepository.getProfile();
  const [settings, setSettings] = useState<AppSettings>(WorkoutRepository.getSettings());
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleToggle = (key: keyof AppSettings) => {
    const updated = { ...settings, [key]: !settings[key] };
    setSettings(updated);
    WorkoutRepository.saveSettings(updated);
    showSaveToast();
  };

  const showSaveToast = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-36 safe-bottom max-w-lg mx-auto p-4 space-y-5">
      {/* Header */}
      <div className="pt-2">
        <span className="text-[11px] font-extrabold tracking-widest text-lime-400 uppercase">
          USER PROFILE & PREFERENCES
        </span>
        <h1 className="text-2xl font-black text-slate-100 tracking-tight mt-0.5">MY FIT PROFILE</h1>
      </div>

      {/* User Info Card */}
      <div className="glass-card p-4 rounded-3xl border border-slate-800 space-y-3 relative overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-lime-400 to-emerald-400 text-slate-950 flex items-center justify-center font-black text-xl shadow-lg shadow-lime-400/20">
            {profile.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">{profile.name}</h2>
            <div className="text-xs text-lime-400 font-semibold">{profile.programName}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Male • {profile.age} Years • {profile.heightCm} cm</div>
          </div>
        </div>

        {/* Goal Description Pill */}
        <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-2.5">
          <Flame className="text-orange-400 shrink-0 mt-0.5" size={16} />
          <div className="text-xs text-slate-300">
            <span className="font-bold text-slate-100 block mb-0.5">Primary Recomp Goal</span>
            {profile.goal}
          </div>
        </div>
      </div>

      {/* App Preferences & Settings */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2">
          <span>Workout Experience Settings</span>
          {savedSuccess && <span className="text-emerald-400 text-[10px] font-extrabold flex items-center gap-1"><Check size={12} /> Saved</span>}
        </div>

        {/* Auto Start Rest Timer */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Bell size={14} className="text-lime-400" /> Auto-Start Rest Timer
            </div>
            <div className="text-[11px] text-slate-400">Trigger countdown immediately upon logging a set</div>
          </div>
          <button
            onClick={() => handleToggle("restTimerAutoStart")}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              settings.restTimerAutoStart ? "bg-lime-400" : "bg-slate-800"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-slate-950 transition-transform ${
                settings.restTimerAutoStart ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Audio Chime */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Volume2 size={14} className="text-sky-400" /> Rest Audio Chime
            </div>
            <div className="text-[11px] text-slate-400">Play subtle pleasant sound when rest ends</div>
          </div>
          <button
            onClick={() => handleToggle("audioChimeEnabled")}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              settings.audioChimeEnabled ? "bg-lime-400" : "bg-slate-800"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-slate-950 transition-transform ${
                settings.audioChimeEnabled ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Haptic Feedback */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Smartphone size={14} className="text-emerald-400" /> Vibration / Haptics
            </div>
            <div className="text-[11px] text-slate-400">Vibrate mobile phone when rest finishes</div>
          </div>
          <button
            onClick={() => handleToggle("hapticFeedbackEnabled")}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              settings.hapticFeedbackEnabled ? "bg-lime-400" : "bg-slate-800"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-slate-950 transition-transform ${
                settings.hapticFeedbackEnabled ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Security & Offline Storage */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2">
          Offline Storage & Data
        </div>

        <div className="flex items-center gap-2.5 text-xs text-slate-300">
          <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
          <span>All workout logs, weights, and rest preferences operate 100% offline via LocalStorage.</span>
        </div>

        <button
          onClick={() => {
            if (confirm("Reset local workout session cache?")) {
              WorkoutRepository.clearActiveSession();
              alert("Cache cleared successfully.");
            }
          }}
          className="w-full py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-700/60"
        >
          <RefreshCw size={14} /> Clear Active Session Cache
        </button>
      </div>

      {/* Dedicated Bottom Clearance Spacer for Floating Navbar */}
      <div className="h-32 w-full shrink-0" aria-hidden="true" />
    </div>
  );
};
