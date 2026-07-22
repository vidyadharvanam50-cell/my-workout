import React, { useState } from "react";
import { TrendingDown, Scale, Ruler, Camera, Plus, Check, Award } from "lucide-react";
import { ProgressRepository } from "../services/progressRepository";
import type { BodyMeasurement } from "../types/workout";

export const ProgressPage: React.FC = () => {
  const profile = ProgressRepository.getProfile();
  const [weightLogs, setWeightLogs] = useState<BodyMeasurement[]>(ProgressRepository.getWeightHistory());
  const [showLogModal, setShowLogModal] = useState(false);

  // New log form state
  const [newWeight, setNewWeight] = useState(profile.currentWeightKg.toString());
  const [newWaist, setNewWaist] = useState("93");
  const [newChest, setNewChest] = useState("110");
  const [newArms, setNewArms] = useState("40");
  const [newThigh, setNewThigh] = useState("63");

  const latest = weightLogs[0] || {
    weightKg: profile.currentWeightKg,
    waistCm: 93,
    chestCm: 110,
    armsCm: 40,
    thighCm: 63
  };

  const totalLost = (profile.startWeightKg - latest.weightKg).toFixed(1);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(newWeight);
    if (isNaN(w)) return;

    const added = ProgressRepository.addMeasurement({
      date: new Date().toISOString().split("T")[0],
      weightKg: w,
      waistCm: parseFloat(newWaist) || undefined,
      chestCm: parseFloat(newChest) || undefined,
      armsCm: parseFloat(newArms) || undefined,
      thighCm: parseFloat(newThigh) || undefined,
      notes: "Progress checkpoint"
    });

    setWeightLogs([added, ...weightLogs]);
    setShowLogModal(false);
  };

  // Milestone progression calculation
  const milestones = [
    { label: "STARTING WEIGHT", weightKg: 110.0, achieved: true },
    { label: "CHECKPOINT 1", weightKg: 103.0, achieved: true },
    { label: "CURRENT", weightKg: 98.5, achieved: true, isCurrent: true },
    { label: "MILESTONE 1", weightKg: 95.0, achieved: false },
    { label: "MILESTONE 2", weightKg: 92.0, achieved: false },
    { label: "PHYSIQUE REVIEW", weightKg: 90.0, achieved: false }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-36 safe-bottom max-w-lg mx-auto p-4 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <span className="text-[11px] font-extrabold tracking-widest text-lime-400 uppercase">
            BODY RECOMPOSITION ANALYTICS
          </span>
          <h1 className="text-2xl font-black text-slate-100 tracking-tight mt-0.5">PROGRESS TIMELINE</h1>
        </div>

        <button
          onClick={() => setShowLogModal(true)}
          className="px-3.5 py-2 rounded-xl bg-lime-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md hover:bg-lime-300 transition-colors"
        >
          <Plus size={16} /> Log Entry
        </button>
      </div>

      {/* Main Stats Hero Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card p-3.5 rounded-2xl border border-slate-800 space-y-1">
          <div className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
            <Scale size={12} className="text-lime-400" /> Current
          </div>
          <div className="text-xl font-black text-slate-100">{latest.weightKg} <span className="text-xs text-slate-400">kg</span></div>
        </div>

        <div className="glass-card p-3.5 rounded-2xl border border-slate-800 space-y-1">
          <div className="text-[10px] uppercase font-bold text-slate-400">Start Weight</div>
          <div className="text-xl font-black text-slate-300">{profile.startWeightKg} <span className="text-xs text-slate-400">kg</span></div>
        </div>

        <div className="glass-card p-3.5 rounded-2xl border border-slate-800 space-y-1">
          <div className="text-[10px] uppercase font-bold text-slate-400">Total Lost</div>
          <div className="text-xl font-black text-emerald-400 flex items-center gap-0.5">
            <TrendingDown size={18} /> -{totalLost} <span className="text-xs">kg</span>
          </div>
        </div>
      </div>

      {/* Milestone Roadmap */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
          <span className="flex items-center gap-1 text-lime-400">
            <Award size={15} /> Recomp Milestone Roadmap
          </span>
          <span>Target ~90 KG</span>
        </div>

        <div className="space-y-2">
          {milestones.map((m) => (
            <div
              key={m.label}
              className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                m.isCurrent
                  ? "bg-slate-900 border-lime-400/80 shadow-md shadow-lime-400/10"
                  : m.achieved
                  ? "bg-emerald-950/30 border-emerald-500/30"
                  : "bg-slate-950/60 border-slate-800 opacity-60"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                    m.achieved ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/30" : "bg-slate-800 text-slate-500"
                  }`}
                >
                  {m.achieved ? <Check size={13} /> : "○"}
                </span>
                <div>
                  <div className="text-xs font-extrabold text-slate-200">{m.label}</div>
                  <div className="text-[11px] text-slate-400 font-medium">{m.weightKg} KG Goal</div>
                </div>
              </div>

              {m.isCurrent && (
                <span className="px-2.5 py-0.5 rounded-full bg-lime-400 text-slate-950 text-[10px] font-black uppercase">
                  Current Status
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SVG Weight Loss Timeline Chart */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Weight History Timeline
        </div>

        <div className="h-40 w-full pt-4 pb-2 relative flex items-end justify-between px-2 bg-slate-950/60 rounded-xl border border-slate-800">
          <svg className="absolute inset-0 w-full h-full p-4 overflow-visible">
            <polyline
              fill="none"
              stroke="#E5F952"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={weightLogs
                .slice()
                .reverse()
                .map((log, idx, arr) => {
                  const x = (idx / (arr.length - 1 || 1)) * 320 + 20;
                  const maxW = 112;
                  const minW = 95;
                  const y = 120 - ((log.weightKg - minW) / (maxW - minW)) * 90;
                  return `${x},${y}`;
                })
                .join(" ")}
            />
          </svg>

          {weightLogs.slice().reverse().map((log) => (
            <div key={log.id} className="flex flex-col items-center z-10">
              <span className="text-[10px] font-bold text-lime-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                {log.weightKg}k
              </span>
              <span className="text-[9px] text-slate-500 mt-1">{log.date.slice(5)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Body Girth Measurements */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
          <span className="flex items-center gap-1.5 text-slate-200">
            <Ruler size={15} className="text-sky-400" /> Body Measurements
          </span>
          <span className="text-slate-500">Centimeters (cm)</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Waist</div>
              <div className="text-base font-extrabold text-slate-100">{latest.waistCm || 93} cm</div>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
              -11 cm
            </span>
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Chest</div>
              <div className="text-base font-extrabold text-slate-100">{latest.chestCm || 110} cm</div>
            </div>
            <span className="text-[10px] text-sky-400 font-bold bg-sky-950/60 px-2 py-0.5 rounded border border-sky-800">
              Preserved
            </span>
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Arms</div>
              <div className="text-base font-extrabold text-slate-100">{latest.armsCm || 40} cm</div>
            </div>
            <span className="text-[10px] text-lime-400 font-bold bg-lime-950/60 px-2 py-0.5 rounded border border-lime-800">
              +2 cm
            </span>
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Thighs</div>
              <div className="text-base font-extrabold text-slate-100">{latest.thighCm || 63.5} cm</div>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
              -4.5 cm
            </span>
          </div>
        </div>
      </div>

      {/* Progress Photos Gallery Preview */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
          <span className="flex items-center gap-1.5 text-slate-200">
            <Camera size={15} className="text-lime-400" /> Progress Photos Timeline
          </span>
          <span className="text-xs text-sky-400 font-semibold cursor-pointer">View All</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="aspect-[3/4] rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-2 text-center relative overflow-hidden group">
            <div className="w-10 h-10 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mb-1">
              <Camera size={18} />
            </div>
            <span className="text-[10px] font-bold text-slate-300">FRONT</span>
            <span className="text-[9px] text-slate-500">110kg vs 98kg</span>
          </div>

          <div className="aspect-[3/4] rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-2 text-center relative overflow-hidden group">
            <div className="w-10 h-10 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mb-1">
              <Camera size={18} />
            </div>
            <span className="text-[10px] font-bold text-slate-300">SIDE</span>
            <span className="text-[9px] text-slate-500">Waist Profile</span>
          </div>

          <div className="aspect-[3/4] rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-2 text-center relative overflow-hidden group">
            <div className="w-10 h-10 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mb-1">
              <Camera size={18} />
            </div>
            <span className="text-[10px] font-bold text-slate-300">BACK</span>
            <span className="text-[9px] text-slate-500">V-Taper Lats</span>
          </div>
        </div>
      </div>

      {/* Dedicated Bottom Clearance Spacer for Floating Navbar */}
      <div className="h-32 w-full shrink-0" aria-hidden="true" />

      {/* Log Modal */}
      {showLogModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl p-5 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-slate-100">Log New Recomp Entry</h3>

            <form onSubmit={handleAddEntry} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Weight (KG)</label>
                <input
                  type="number"
                  step="0.1"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-sm focus:border-lime-400 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Waist (CM)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newWaist}
                    onChange={(e) => setNewWaist(e.target.value)}
                    className="w-full mt-1 p-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:border-lime-400 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Chest (CM)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newChest}
                    onChange={(e) => setNewChest(e.target.value)}
                    className="w-full mt-1 p-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:border-lime-400 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Arms (CM)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newArms}
                    onChange={(e) => setNewArms(e.target.value)}
                    className="w-full mt-1 p-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:border-lime-400 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Thighs (CM)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newThigh}
                    onChange={(e) => setNewThigh(e.target.value)}
                    className="w-full mt-1 p-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:border-lime-400 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-lime-400 text-slate-950 text-xs font-extrabold hover:bg-lime-300"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
