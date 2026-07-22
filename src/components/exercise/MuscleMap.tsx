import React from "react";
import type { MuscleGroup } from "../../types/workout";

interface MuscleMapProps {
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
}

export const MuscleMap: React.FC<MuscleMapProps> = ({
  primaryMuscles,
  secondaryMuscles
}) => {
  const isPrimary = (group: MuscleGroup) => primaryMuscles.includes(group);
  const isSecondary = (group: MuscleGroup) => secondaryMuscles.includes(group);

  const getMuscleColor = (group: MuscleGroup) => {
    if (isPrimary(group)) return "#E5F952"; // Neon Lime
    if (isSecondary(group)) return "#38BDF8"; // Sky Cyan
    return "#272E3F"; // Base Muted Dark
  };

  return (
    <div className="rounded-xl glass-card p-3 border border-slate-800 bg-slate-950/70">
      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
        <span>Target Muscle Map</span>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5F952]" />
            <span className="text-slate-300 font-medium">Primary</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
            <span className="text-slate-300 font-medium">Secondary</span>
          </span>
        </div>
      </div>

      <div className="flex justify-center items-center py-1">
        <svg viewBox="0 0 200 240" className="w-full max-w-[200px] h-auto filter drop-shadow">
          {/* Head & Neck */}
          <circle cx="100" cy="28" r="14" fill="#1E2638" stroke="#334155" strokeWidth="1.5" />
          <rect x="94" y="42" width="12" height="12" fill="#1E2638" />

          {/* Shoulders / Traps */}
          <path d="M 70,58 L 100,50 L 130,58 L 142,75 L 58,75 Z" fill={getMuscleColor("Rhomboids/Traps")} stroke="#1E293B" strokeWidth="1.5" />
          <path d="M 54,72 Q 45,85 58,105 L 68,90 Z" fill={getMuscleColor("Front Delts")} stroke="#1E293B" strokeWidth="1.5" />
          <path d="M 146,72 Q 155,85 142,105 L 132,90 Z" fill={getMuscleColor("Side Delts")} stroke="#1E293B" strokeWidth="1.5" />

          {/* Upper Chest (Clavicular) */}
          <path d="M 68,76 L 100,76 L 100,88 L 66,88 Z" fill={getMuscleColor("Upper Chest")} stroke="#1E293B" strokeWidth="1.5" />
          <path d="M 100,76 L 132,76 L 134,88 L 100,88 Z" fill={getMuscleColor("Upper Chest")} stroke="#1E293B" strokeWidth="1.5" />

          {/* Mid/Lower Chest */}
          <path d="M 66,89 L 100,89 L 98,106 L 68,104 Z" fill={getMuscleColor("Mid/Lower Chest")} stroke="#1E293B" strokeWidth="1.5" />
          <path d="M 100,89 L 134,89 L 132,104 L 102,106 Z" fill={getMuscleColor("Mid/Lower Chest")} stroke="#1E293B" strokeWidth="1.5" />

          {/* Biceps & Triceps Arms */}
          <rect x="42" y="92" width="14" height="30" rx="6" fill={getMuscleColor("Biceps")} stroke="#1E293B" strokeWidth="1.5" />
          <rect x="144" y="92" width="14" height="30" rx="6" fill={getMuscleColor("Triceps")} stroke="#1E293B" strokeWidth="1.5" />

          {/* Lats Outer Back/Ribs */}
          <path d="M 64,106 L 75,106 L 78,138 L 68,135 Z" fill={getMuscleColor("Lats")} stroke="#1E293B" strokeWidth="1.5" />
          <path d="M 136,106 L 125,106 L 122,138 L 132,135 Z" fill={getMuscleColor("Lats")} stroke="#1E293B" strokeWidth="1.5" />

          {/* Abs / Core */}
          <path d="M 76,108 L 124,108 L 120,150 L 80,150 Z" fill={getMuscleColor("Abs/Core")} stroke="#1E293B" strokeWidth="1.5" />

          {/* Hips / Glutes */}
          <path d="M 75,152 L 125,152 L 130,172 L 70,172 Z" fill={getMuscleColor("Glutes")} stroke="#1E293B" strokeWidth="1.5" />

          {/* Quads Thighs */}
          <rect x="72" y="174" width="24" height="42" rx="6" fill={getMuscleColor("Quads")} stroke="#1E293B" strokeWidth="1.5" />
          <rect x="104" y="174" width="24" height="42" rx="6" fill={getMuscleColor("Quads")} stroke="#1E293B" strokeWidth="1.5" />

          {/* Hamstrings / Calves Lower Legs */}
          <rect x="74" y="218" width="20" height="20" rx="4" fill={getMuscleColor("Calves")} stroke="#1E293B" strokeWidth="1.5" />
          <rect x="106" y="218" width="20" height="20" rx="4" fill={getMuscleColor("Calves")} stroke="#1E293B" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Target Muscle Pills */}
      <div className="flex flex-wrap gap-1.5 mt-2">
        {primaryMuscles.map((m) => (
          <span key={m} className="px-2 py-0.5 rounded-md bg-lime-400/20 text-lime-300 border border-lime-400/40 text-[11px] font-semibold">
            {m}
          </span>
        ))}
        {secondaryMuscles.map((m) => (
          <span key={m} className="px-2 py-0.5 rounded-md bg-sky-400/20 text-sky-300 border border-sky-400/40 text-[11px] font-medium">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
};
