import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertTriangle, ShieldAlert, Wind, Activity } from "lucide-react";
import type { Exercise } from "../../types/workout";
import { ExerciseAnimation } from "./ExerciseAnimation";
import { MuscleMap } from "./MuscleMap";

interface ExerciseFormGuideSheetProps {
  exercise: Exercise | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ExerciseFormGuideSheet: React.FC<ExerciseFormGuideSheetProps> = ({
  exercise,
  isOpen,
  onClose
}) => {
  if (!exercise) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Bottom Sheet Drawer */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-slate-900 border-t border-slate-700/80 rounded-t-3xl z-50 max-h-[90vh] flex flex-col shadow-2xl safe-bottom overflow-hidden"
          >
            {/* Grab Handle Header */}
            <div className="flex flex-col items-center pt-3 pb-2 px-4 border-b border-slate-800 bg-slate-900 sticky top-0 z-10">
              <div className="w-12 h-1.5 rounded-full bg-slate-700 mb-3" />
              <div className="w-full flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100">{exercise.name}</h2>
                  <p className="text-xs text-lime-400 font-medium">Complete Form & Technique Guide</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-4 overflow-y-auto space-y-5 flex-1">
              {/* Animation */}
              <ExerciseAnimation
                exerciseId={exercise.id}
                animationType={exercise.animationType}
                exerciseName={exercise.name}
              />

              {/* Target Muscle Map */}
              <MuscleMap
                primaryMuscles={exercise.primaryMuscles}
                secondaryMuscles={exercise.secondaryMuscles}
              />

              {/* Tempo & Breathing Quick Bar */}
              <div className="grid grid-cols-2 gap-3">
                {exercise.tempo && (
                  <div className="glass-card p-3 rounded-xl border border-slate-800 flex items-center gap-2.5">
                    <Activity className="text-sky-400" size={18} />
                    <div>
                      <div className="text-[10px] uppercase font-semibold text-slate-400">Prescribed Tempo</div>
                      <div className="text-xs font-bold text-slate-200">{exercise.tempo}</div>
                    </div>
                  </div>
                )}
                {exercise.breathing && (
                  <div className="glass-card p-3 rounded-xl border border-slate-800 flex items-center gap-2.5">
                    <Wind className="text-lime-400" size={18} />
                    <div>
                      <div className="text-[10px] uppercase font-semibold text-slate-400">Breathing Pattern</div>
                      <div className="text-xs font-medium text-slate-300 leading-tight">{exercise.breathing[0]}</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Cues */}
              <div>
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Key Form Cues</h3>
                <div className="space-y-1.5">
                  {exercise.cues.map((cue, idx) => (
                    <div key={idx} className="flex items-start gap-2 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                      <CheckCircle2 size={16} className="text-lime-400 shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-200 font-medium">{cue}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Setup Steps */}
              <div>
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Setup & Positioning</h3>
                <ol className="space-y-2 pl-2">
                  {exercise.setup.map((step, idx) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-slate-800 text-lime-400 flex items-center justify-center font-bold text-[10px] shrink-0">
                        {idx + 1}
                      </span>
                      <span className="mt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Execution Steps */}
              <div>
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Step-By-Step Execution</h3>
                <ol className="space-y-2 pl-2">
                  {exercise.execution.map((step, idx) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-sky-950 text-sky-400 flex items-center justify-center font-bold text-[10px] shrink-0 border border-sky-800">
                        {idx + 1}
                      </span>
                      <span className="mt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Common Mistakes */}
              <div>
                <h3 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  <span>Common Mistakes To Avoid</span>
                </h3>
                <div className="space-y-1.5">
                  {exercise.mistakes.map((mistake, idx) => (
                    <div key={idx} className="flex items-start gap-2 bg-red-950/30 p-2.5 rounded-lg border border-red-900/40">
                      <span className="text-red-400 font-bold text-xs">❌</span>
                      <span className="text-xs text-red-200/90">{mistake}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety Notes */}
              {exercise.safetyNotes && exercise.safetyNotes.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-800/50 flex items-start gap-2.5">
                  <ShieldAlert className="text-amber-400 shrink-0 mt-0.5" size={18} />
                  <div className="text-xs text-amber-200">
                    <span className="font-bold text-amber-300 block mb-0.5">Safety Precaution</span>
                    {exercise.safetyNotes[0]}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Button */}
            <div className="p-4 border-t border-slate-800 bg-slate-900">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm transition-colors"
              >
                Got It • Back to Session
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
