import type { WorkoutDay } from "../types/workout";
import { EXERCISES } from "./exercises";

export const WORKOUT_DAYS: Record<string, WorkoutDay> = {
  Monday: {
    id: "monday_push_a",
    day: "Monday",
    title: "PUSH A",
    subtitle: "Chest • Shoulders • Triceps",
    muscleGroups: ["Chest", "Shoulders", "Triceps"],
    estimatedMinutes: 95,
    weightTrainingMinutes: 65,
    cardioMinutes: 30,
    exercises: [
      EXERCISES.incline_db_press,
      EXERCISES.machine_chest_press,
      EXERCISES.cable_fly,
      EXERCISES.seated_db_shoulder_press,
      EXERCISES.cable_lateral_raise,
      EXERCISES.rope_triceps_pushdown,
      EXERCISES.overhead_cable_triceps_ext
    ],
    cardio: {
      id: "cardio_incline_treadmill_mon",
      name: "Incline Treadmill Walk",
      durationMinutes: 30,
      speedRangeKmH: "4.0 – 5.5 km/h",
      inclineRangePercent: "5 – 10%",
      intensity: "Moderate",
      cues: [
        "Stand tall and upright — do not hunch forward.",
        "Avoid leaning heavily or hanging onto the handrails.",
        "Swing arms naturally at your sides to increase core engagement.",
        "Maintain a steady, rhythmic breathing pattern."
      ],
      feelDescription: "You should be breathing distinctly harder than normal, sweating lightly, but still able to speak short sentences."
    }
  },

  Tuesday: {
    id: "tuesday_pull_a",
    day: "Tuesday",
    title: "PULL A",
    subtitle: "Back • Rear Delts • Biceps",
    muscleGroups: ["Back", "Rear Delts", "Biceps"],
    estimatedMinutes: 95,
    weightTrainingMinutes: 65,
    cardioMinutes: 30,
    exercises: [
      EXERCISES.lat_pulldown,
      EXERCISES.chest_supported_row,
      EXERCISES.seated_cable_row,
      EXERCISES.straight_arm_pulldown,
      EXERCISES.reverse_pec_deck,
      EXERCISES.db_cable_curl,
      EXERCISES.hammer_curl
    ],
    cardio: {
      id: "cardio_bike_tue",
      name: "Stationary Bike",
      durationMinutes: 30,
      speedRangeKmH: "75–85 RPM",
      intensity: "Moderate",
      cues: [
        "Keep shoulders relaxed away from ears.",
        "Push through the mid-foot on pedal downstrokes.",
        "Maintain consistent cadences without surging dramatically."
      ],
      feelDescription: "Target Zone 2 cardio: moderate effort with warm legs and steady sweat rate."
    }
  },

  Wednesday: {
    id: "wednesday_legs_a",
    day: "Wednesday",
    title: "LEGS A + CORE",
    subtitle: "Quads • Hamstrings • Calves • Core",
    muscleGroups: ["Quads", "Hamstrings", "Calves", "Core"],
    estimatedMinutes: 90,
    weightTrainingMinutes: 75,
    cardioMinutes: 15,
    exercises: [
      EXERCISES.leg_press,
      EXERCISES.romanian_deadlift,
      EXERCISES.bulgarian_split_squat,
      EXERCISES.leg_curl,
      EXERCISES.calf_raise,
      EXERCISES.cable_crunch,
      EXERCISES.hanging_knee_raise
    ],
    cardio: {
      id: "cardio_easy_walk_wed",
      name: "Easy Recovery Walking",
      durationMinutes: 15,
      speedRangeKmH: "3.5 – 4.5 km/h",
      intensity: "Low",
      cues: [
        "Focus on active leg blood flow and flushing fatigue.",
        "Relax shoulders and breathe deeply into lower lungs."
      ],
      feelDescription: "Very comfortable walk to promote recovery and clear leg congestion."
    }
  },

  Thursday: {
    id: "thursday_push_b",
    day: "Thursday",
    title: "PUSH B",
    subtitle: "Chest • Shoulders • Triceps",
    muscleGroups: ["Chest", "Shoulders", "Triceps"],
    estimatedMinutes: 95,
    weightTrainingMinutes: 65,
    cardioMinutes: 30,
    exercises: [
      EXERCISES.flat_db_press,
      EXERCISES.incline_machine_press,
      EXERCISES.pec_deck,
      EXERCISES.machine_shoulder_press,
      EXERCISES.cable_lateral_raise,
      EXERCISES.rope_triceps_pushdown,
      EXERCISES.overhead_cable_triceps_ext
    ],
    cardio: {
      id: "cardio_incline_treadmill_thu",
      name: "Incline Treadmill Walk",
      durationMinutes: 30,
      speedRangeKmH: "4.0 – 5.5 km/h",
      inclineRangePercent: "5 – 10%",
      intensity: "Moderate",
      cues: [
        "Focus on smooth heel-to-toe stride.",
        "Keep spine tall and abs engaged."
      ],
      feelDescription: "Steady fat-burning effort maintaining elevated heart rate."
    }
  },

  Friday: {
    id: "friday_pull_b",
    day: "Friday",
    title: "PULL B",
    subtitle: "Back • Rear Delts • Biceps",
    muscleGroups: ["Back", "Rear Delts", "Biceps"],
    estimatedMinutes: 95,
    weightTrainingMinutes: 65,
    cardioMinutes: 30,
    exercises: [
      EXERCISES.assisted_pull_up,
      EXERCISES.lat_pulldown,
      EXERCISES.chest_supported_row,
      EXERCISES.seated_cable_row,
      EXERCISES.reverse_pec_deck,
      EXERCISES.db_cable_curl,
      EXERCISES.hammer_curl
    ],
    cardio: {
      id: "cardio_elliptical_fri",
      name: "Bike / Elliptical Trainer",
      durationMinutes: 30,
      intensity: "Moderate",
      cues: [
        "Push and pull handles actively with legs gliding smoothly.",
        "Maintain upright torso posture."
      ],
      feelDescription: "Low-impact total body cardiovascular effort."
    }
  },

  Saturday: {
    id: "saturday_legs_b",
    day: "Saturday",
    title: "LEGS B + CORE",
    subtitle: "Quads • Hamstrings • Core",
    muscleGroups: ["Quads", "Hamstrings", "Calves", "Core"],
    estimatedMinutes: 90,
    weightTrainingMinutes: 75,
    cardioMinutes: 15,
    exercises: [
      EXERCISES.hack_squat,
      EXERCISES.leg_curl,
      EXERCISES.bulgarian_split_squat,
      EXERCISES.leg_extension,
      EXERCISES.calf_raise,
      EXERCISES.cable_crunch,
      EXERCISES.plank
    ],
    cardio: {
      id: "cardio_easy_cardio_sat",
      name: "Easy Cardio Flush",
      durationMinutes: 15,
      intensity: "Low",
      cues: ["Light incline walk or easy cycle."],
      feelDescription: "Gentle flush after intense leg volume."
    }
  },

  Sunday: {
    id: "sunday_recovery",
    day: "Sunday",
    title: "RECOVERY DAY",
    subtitle: "Rest • Hydration • Muscle Growth",
    muscleGroups: ["Full Body Recovery"],
    estimatedMinutes: 45,
    weightTrainingMinutes: 0,
    cardioMinutes: 30,
    exercises: [],
    recovery: {
      message: "Recovery is where muscle rebuilding and fat loss adaptation take place. Give your nervous system and joint tissues the rest required to come back stronger on Monday Push A.",
      walkMinutes: "30–60 minutes light outdoors walk",
      targets: {
        hydration: "3.5 – 4.0 Liters Water",
        protein: "180 – 200g High Quality Protein",
        sleep: "8.0 – 9.0 Hours Deep Sleep",
        mobility: "10–15 mins Light Hip & Thoracic Mobility"
      }
    }
  }
};
