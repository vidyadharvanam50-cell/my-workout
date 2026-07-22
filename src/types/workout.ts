export type MuscleGroup =
  | "Upper Chest"
  | "Mid/Lower Chest"
  | "Front Delts"
  | "Side Delts"
  | "Rear Delts"
  | "Triceps"
  | "Lats"
  | "Upper Back"
  | "Rhomboids/Traps"
  | "Biceps"
  | "Brachialis"
  | "Quads"
  | "Hamstrings"
  | "Glutes"
  | "Calves"
  | "Abs/Core"
  | "Obliques";

export type Category = "Chest" | "Shoulders" | "Triceps" | "Back" | "Rear Delts" | "Biceps" | "Legs" | "Core" | "Cardio";

export type ExerciseAlternative = {
  exerciseId: string;
  name: string;
  reason: string;
  similarity: 1 | 2 | 3 | 4 | 5;
  equipment: string[];
};

export type Exercise = {
  id: string;
  name: string;
  category: Category;
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  sets: number;
  repMin?: number;
  repMax?: number;
  durationSeconds?: number;
  restSeconds: number;
  animationType: string; // SVG animation archetype identifier
  setup: string[];
  execution: string[];
  breathing?: string[];
  tempo?: string;
  cues: string[];
  mistakes: string[];
  safetyNotes?: string[];
  alternatives: ExerciseAlternative[];
};

export type CardioSession = {
  id: string;
  name: string;
  durationMinutes: number;
  speedRangeKmH?: string;
  inclineRangePercent?: string;
  intensity: "Low" | "Moderate" | "High";
  cues: string[];
  feelDescription: string;
};

export type RecoveryPlan = {
  message: string;
  walkMinutes: string;
  targets: {
    hydration: string;
    protein: string;
    sleep: string;
    mobility: string;
  };
};

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type WorkoutDay = {
  id: string;
  day: DayOfWeek;
  title: string;
  subtitle: string;
  muscleGroups: string[];
  estimatedMinutes: number;
  weightTrainingMinutes: number;
  cardioMinutes: number;
  exercises: Exercise[];
  cardio?: CardioSession;
  recovery?: RecoveryPlan;
};

export type SetLog = {
  setNumber: number;
  weightKg: number;
  reps: number;
  rir?: number; // Reps in reserve
  completed: boolean;
  timestamp: string;
};

export type ExerciseLog = {
  exerciseId: string;
  exerciseName: string;
  replacedWithId?: string; // If an alternative was used
  replacedWithName?: string;
  sets: SetLog[];
};

export type WorkoutSessionLog = {
  id: string;
  workoutDayId: string;
  day: DayOfWeek;
  title: string;
  date: string;
  startTime: string;
  endTime?: string;
  durationSeconds: number;
  completed: boolean;
  exerciseLogs: Record<string, ExerciseLog>;
  cardioCompleted?: boolean;
};

export type BodyMeasurement = {
  id: string;
  date: string;
  weightKg: number;
  waistCm?: number;
  chestCm?: number;
  armsCm?: number;
  thighCm?: number;
  notes?: string;
};

export type UserProfile = {
  name: string;
  age: number;
  heightCm: number;
  startWeightKg: number;
  currentWeightKg: number;
  targetMilestoneKg: number;
  goal: string;
  programName: string;
};

export type AppSettings = {
  restTimerAutoStart: boolean;
  audioChimeEnabled: boolean;
  hapticFeedbackEnabled: boolean;
  defaultRestSeconds: number;
};
