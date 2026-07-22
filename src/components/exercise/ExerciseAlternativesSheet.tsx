import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Shuffle, Dumbbell, Check } from "lucide-react";
import type { Exercise, ExerciseAlternative } from "../../types/workout";
import { EXERCISES } from "../../data/exercises";

interface ExerciseAlternativesSheetProps {
  exercise: Exercise | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectAlternative: (alternative: Exercise) => void;
  currentActiveExerciseId?: string;
}

export const ExerciseAlternativesSheet: React.FC<ExerciseAlternativesSheetProps> = ({
  exercise,
  isOpen,
  onClose,
  onSelectAlternative,
  currentActiveExerciseId
}) => {
  if (!exercise) return null;

  const renderStars = (similarity: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={13}
        className={i < similarity ? "fill-amber-400 text-amber-400" : "text-slate-700"}
      />
    ));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-slate-900 border-t border-slate-700/80 rounded-t-3xl z-50 max-h-[85vh] flex flex-col shadow-2xl safe-bottom overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-col items-center pt-3 pb-2 px-4 border-b border-slate-800 bg-slate-900 sticky top-0 z-10">
              <div className="w-12 h-1.5 rounded-full bg-slate-700 mb-3" />
              <div className="w-full flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-lime-400 text-xs font-bold uppercase tracking-wide">
                    <Shuffle size={14} />
                    <span>Exercise Alternatives</span>
                  </div>
                  <h2 className="text-base font-bold text-slate-100">{exercise.name}</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Alternatives List */}
            <div className="p-4 overflow-y-auto space-y-4 flex-1">
              <p className="text-xs text-slate-400 leading-relaxed">
                If the machine or dumbbells for <span className="text-slate-200 font-semibold">{exercise.name}</span> are occupied, swap to a best-matched alternative below for today's workout.
              </p>

              {/* Base Original Exercise Card */}
              <div className="p-3.5 rounded-xl border border-slate-700 bg-slate-850/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Current Base Exercise</span>
                  <div className="text-sm font-bold text-slate-200">{exercise.name}</div>
                </div>
                {currentActiveExerciseId === exercise.id && (
                  <span className="px-2.5 py-1 rounded-full bg-lime-400/20 text-lime-300 text-xs font-bold border border-lime-400/30 flex items-center gap-1">
                    <Check size={13} /> Active
                  </span>
                )}
              </div>

              {/* Alternatives List */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Recommended Substitutes</div>

                {exercise.alternatives.map((alt: ExerciseAlternative, index: number) => {
                  const altFullObj = EXERCISES[alt.exerciseId] || {
                    id: alt.exerciseId,
                    name: alt.name,
                    category: exercise.category,
                    primaryMuscles: exercise.primaryMuscles,
                    secondaryMuscles: exercise.secondaryMuscles,
                    sets: exercise.sets,
                    repMin: exercise.repMin,
                    repMax: exercise.repMax,
                    restSeconds: exercise.restSeconds,
                    animationType: exercise.animationType,
                    setup: exercise.setup,
                    execution: exercise.execution,
                    cues: exercise.cues,
                    mistakes: exercise.mistakes,
                    alternatives: []
                  };

                  const isCurrentlyActive = currentActiveExerciseId === alt.exerciseId;

                  return (
                    <div
                      key={alt.exerciseId || index}
                      className="p-4 rounded-xl glass-card border border-slate-800 hover:border-slate-700 transition-all flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-100">{alt.name}</h4>
                          </div>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="text-[11px] text-slate-400 font-medium">Biomechanics Match:</span>
                            <div className="flex items-center gap-0.5">{renderStars(alt.similarity)}</div>
                          </div>
                        </div>

                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                          Option #{index + 1}
                        </span>
                      </div>

                      {/* Reason to Choose */}
                      <div className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">
                        <span className="text-lime-400 font-semibold">Best when: </span>
                        {alt.reason}
                      </div>

                      {/* Equipment Needed */}
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                        <Dumbbell size={13} className="text-sky-400" />
                        <span>Equipment: {alt.equipment.join(", ")}</span>
                      </div>

                      {/* CTA Button */}
                      <button
                        onClick={() => {
                          onSelectAlternative(altFullObj as Exercise);
                          onClose();
                        }}
                        disabled={isCurrentlyActive}
                        className={`w-full py-2.5 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                          isCurrentlyActive
                            ? "bg-slate-800 text-slate-400 cursor-default"
                            : "bg-lime-400 hover:bg-lime-300 text-slate-950 shadow-lg shadow-lime-400/10 active:scale-[0.98]"
                        }`}
                      >
                        {isCurrentlyActive ? (
                          <>
                            <Check size={14} /> Currently Replaced
                          </>
                        ) : (
                          <>Use This Substitute For Today</>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
