export const WORKOUTX_API_KEY = "wx_c3e4063c241097ae8a5a2c2d6ca28b4c62320d3c9069788bfe630375";

export const EXERCISE_GIFS: Record<string, { id: string; name: string; url: string }> = {
  // Base Exercises
  incline_db_press: {
    id: "0314",
    name: "Dumbbell Incline Bench Press",
    url: `https://api.workoutxapp.com/v1/gifs/0314.gif?api-key=${WORKOUTX_API_KEY}`
  },
  machine_chest_press: {
    id: "0596",
    name: "Lever Chest Press",
    url: `https://api.workoutxapp.com/v1/gifs/0596.gif?api-key=${WORKOUTX_API_KEY}`
  },
  cable_fly: {
    id: "0227",
    name: "Cable Standing Fly",
    url: `https://api.workoutxapp.com/v1/gifs/0227.gif?api-key=${WORKOUTX_API_KEY}`
  },
  flat_db_press: {
    id: "0289",
    name: "Dumbbell Bench Press",
    url: `https://api.workoutxapp.com/v1/gifs/0289.gif?api-key=${WORKOUTX_API_KEY}`
  },
  incline_machine_press: {
    id: "0598",
    name: "Lever Incline Chest Press",
    url: `https://api.workoutxapp.com/v1/gifs/0598.gif?api-key=${WORKOUTX_API_KEY}`
  },
  pec_deck: {
    id: "0593",
    name: "Lever Seated Fly (Butterfly)",
    url: `https://api.workoutxapp.com/v1/gifs/0593.gif?api-key=${WORKOUTX_API_KEY}`
  },
  seated_db_shoulder_press: {
    id: "0387",
    name: "Dumbbell Seated Shoulder Press",
    url: `https://api.workoutxapp.com/v1/gifs/0387.gif?api-key=${WORKOUTX_API_KEY}`
  },
  cable_lateral_raise: {
    id: "0178",
    name: "Cable Lateral Raise",
    url: `https://api.workoutxapp.com/v1/gifs/0178.gif?api-key=${WORKOUTX_API_KEY}`
  },
  machine_shoulder_press: {
    id: "0612",
    name: "Lever Seated Shoulder Press",
    url: `https://api.workoutxapp.com/v1/gifs/0612.gif?api-key=${WORKOUTX_API_KEY}`
  },
  rope_triceps_pushdown: {
    id: "0201",
    name: "Cable Pushdown",
    url: `https://api.workoutxapp.com/v1/gifs/0201.gif?api-key=${WORKOUTX_API_KEY}`
  },
  overhead_cable_triceps_ext: {
    id: "0194",
    name: "Cable Overhead Triceps Extension",
    url: `https://api.workoutxapp.com/v1/gifs/0194.gif?api-key=${WORKOUTX_API_KEY}`
  },
  lat_pulldown: {
    id: "0150",
    name: "Cable Front Lat Pulldown",
    url: `https://api.workoutxapp.com/v1/gifs/0150.gif?api-key=${WORKOUTX_API_KEY}`
  },
  chest_supported_row: {
    id: "0592",
    name: "Lever Chest Supported Row",
    url: `https://api.workoutxapp.com/v1/gifs/0592.gif?api-key=${WORKOUTX_API_KEY}`
  },
  seated_cable_row: {
    id: "0204",
    name: "Cable Seated Row",
    url: `https://api.workoutxapp.com/v1/gifs/0204.gif?api-key=${WORKOUTX_API_KEY}`
  },
  straight_arm_pulldown: {
    id: "0238",
    name: "Cable Straight Arm Pulldown",
    url: `https://api.workoutxapp.com/v1/gifs/0238.gif?api-key=${WORKOUTX_API_KEY}`
  },
  reverse_pec_deck: {
    id: "0154",
    name: "Cable Cross-over Reverse Fly",
    url: `https://api.workoutxapp.com/v1/gifs/0154.gif?api-key=${WORKOUTX_API_KEY}`
  },
  db_cable_curl: {
    id: "0294",
    name: "Dumbbell Biceps Curl",
    url: `https://api.workoutxapp.com/v1/gifs/0294.gif?api-key=${WORKOUTX_API_KEY}`
  },
  hammer_curl: {
    id: "0165",
    name: "Cable Hammer Curl",
    url: `https://api.workoutxapp.com/v1/gifs/0165.gif?api-key=${WORKOUTX_API_KEY}`
  },
  leg_press: {
    id: "0739",
    name: "Sled 45° Leg Press",
    url: `https://api.workoutxapp.com/v1/gifs/0739.gif?api-key=${WORKOUTX_API_KEY}`
  },
  romanian_deadlift: {
    id: "0085",
    name: "Barbell Romanian Deadlift",
    url: `https://api.workoutxapp.com/v1/gifs/0085.gif?api-key=${WORKOUTX_API_KEY}`
  },
  bulgarian_split_squat: {
    id: "0097",
    name: "Barbell Side Split Squat",
    url: `https://api.workoutxapp.com/v1/gifs/0097.gif?api-key=${WORKOUTX_API_KEY}`
  },
  leg_curl: {
    id: "0591",
    name: "Lever Seated Leg Curl",
    url: `https://api.workoutxapp.com/v1/gifs/0591.gif?api-key=${WORKOUTX_API_KEY}`
  },
  calf_raise: {
    id: "0088",
    name: "Barbell Seated Calf Raise",
    url: `https://api.workoutxapp.com/v1/gifs/0088.gif?api-key=${WORKOUTX_API_KEY}`
  },
  hack_squat: {
    id: "0046",
    name: "Barbell Hack Squat",
    url: `https://api.workoutxapp.com/v1/gifs/0046.gif?api-key=${WORKOUTX_API_KEY}`
  },
  leg_extension: {
    id: "0585",
    name: "Lever Leg Extension",
    url: `https://api.workoutxapp.com/v1/gifs/0585.gif?api-key=${WORKOUTX_API_KEY}`
  },
  cable_crunch: {
    id: "0175",
    name: "Cable Kneeling Crunch",
    url: `https://api.workoutxapp.com/v1/gifs/0175.gif?api-key=${WORKOUTX_API_KEY}`
  },
  hanging_knee_raise: {
    id: "0010",
    name: "Assisted Hanging Knee Raise",
    url: `https://api.workoutxapp.com/v1/gifs/0010.gif?api-key=${WORKOUTX_API_KEY}`
  },
  plank: {
    id: "0468",
    name: "Plank",
    url: `https://api.workoutxapp.com/v1/gifs/0468.gif?api-key=${WORKOUTX_API_KEY}`
  },
  assisted_pull_up: {
    id: "0017",
    name: "Assisted Pull-up",
    url: `https://api.workoutxapp.com/v1/gifs/0017.gif?api-key=${WORKOUTX_API_KEY}`
  },

  // Alternative Exercises Mapping (GymVisual GIFs)
  smith_incline_press: {
    id: "0047",
    name: "Smith Incline Press",
    url: `https://api.workoutxapp.com/v1/gifs/0047.gif?api-key=${WORKOUTX_API_KEY}`
  },
  low_to_high_cable_press: {
    id: "0227",
    name: "Low to High Cable Press",
    url: `https://api.workoutxapp.com/v1/gifs/0227.gif?api-key=${WORKOUTX_API_KEY}`
  },
  barbell_bench_press: {
    id: "0025",
    name: "Barbell Bench Press",
    url: `https://api.workoutxapp.com/v1/gifs/0025.gif?api-key=${WORKOUTX_API_KEY}`
  },
  smith_bench_press: {
    id: "0047",
    name: "Smith Bench Press",
    url: `https://api.workoutxapp.com/v1/gifs/0047.gif?api-key=${WORKOUTX_API_KEY}`
  },
  db_fly: {
    id: "0308",
    name: "Dumbbell Fly",
    url: `https://api.workoutxapp.com/v1/gifs/0308.gif?api-key=${WORKOUTX_API_KEY}`
  },
  arnold_press: {
    id: "0338",
    name: "Arnold Press",
    url: `https://api.workoutxapp.com/v1/gifs/0338.gif?api-key=${WORKOUTX_API_KEY}`
  },
  db_lateral_raise: {
    id: "0334",
    name: "Dumbbell Lateral Raise",
    url: `https://api.workoutxapp.com/v1/gifs/0334.gif?api-key=${WORKOUTX_API_KEY}`
  },
  straight_bar_pushdown: {
    id: "0200",
    name: "Straight Bar Pushdown",
    url: `https://api.workoutxapp.com/v1/gifs/0200.gif?api-key=${WORKOUTX_API_KEY}`
  },
  v_bar_pushdown: {
    id: "0201",
    name: "V-Bar Pushdown",
    url: `https://api.workoutxapp.com/v1/gifs/0201.gif?api-key=${WORKOUTX_API_KEY}`
  },
  db_overhead_ext: {
    id: "0364",
    name: "Dumbbell Overhead Extension",
    url: `https://api.workoutxapp.com/v1/gifs/0364.gif?api-key=${WORKOUTX_API_KEY}`
  },
  ez_skull_crusher: {
    id: "0054",
    name: "EZ-Bar Skull Crusher",
    url: `https://api.workoutxapp.com/v1/gifs/0054.gif?api-key=${WORKOUTX_API_KEY}`
  },
  neutral_pulldown: {
    id: "0150",
    name: "Neutral Grip Pulldown",
    url: `https://api.workoutxapp.com/v1/gifs/0150.gif?api-key=${WORKOUTX_API_KEY}`
  },
  t_bar_row: {
    id: "0608",
    name: "T-Bar Row",
    url: `https://api.workoutxapp.com/v1/gifs/0608.gif?api-key=${WORKOUTX_API_KEY}`
  },
  plate_loaded_row: {
    id: "0592",
    name: "Plate Loaded Row",
    url: `https://api.workoutxapp.com/v1/gifs/0592.gif?api-key=${WORKOUTX_API_KEY}`
  },
  machine_row: {
    id: "0608",
    name: "Machine Row",
    url: `https://api.workoutxapp.com/v1/gifs/0608.gif?api-key=${WORKOUTX_API_KEY}`
  },
  single_arm_cable_row: {
    id: "0204",
    name: "Single Arm Cable Row",
    url: `https://api.workoutxapp.com/v1/gifs/0204.gif?api-key=${WORKOUTX_API_KEY}`
  },
  cable_pullover: {
    id: "0238",
    name: "Cable Pullover",
    url: `https://api.workoutxapp.com/v1/gifs/0238.gif?api-key=${WORKOUTX_API_KEY}`
  },
  cable_rear_delt_fly: {
    id: "0154",
    name: "Cable Rear Delt Fly",
    url: `https://api.workoutxapp.com/v1/gifs/0154.gif?api-key=${WORKOUTX_API_KEY}`
  },
  face_pull: {
    id: "0198",
    name: "Rope Face Pull",
    url: `https://api.workoutxapp.com/v1/gifs/0198.gif?api-key=${WORKOUTX_API_KEY}`
  },
  ez_bar_curl: {
    id: "0031",
    name: "EZ-Bar Curl",
    url: `https://api.workoutxapp.com/v1/gifs/0031.gif?api-key=${WORKOUTX_API_KEY}`
  },
  preacher_curl: {
    id: "0604",
    name: "Preacher Curl",
    url: `https://api.workoutxapp.com/v1/gifs/0604.gif?api-key=${WORKOUTX_API_KEY}`
  },
  rope_hammer_curl: {
    id: "0165",
    name: "Rope Hammer Curl",
    url: `https://api.workoutxapp.com/v1/gifs/0165.gif?api-key=${WORKOUTX_API_KEY}`
  },
  goblet_squat: {
    id: "0309",
    name: "Goblet Squat",
    url: `https://api.workoutxapp.com/v1/gifs/0309.gif?api-key=${WORKOUTX_API_KEY}`
  },
  smith_squat: {
    id: "0046",
    name: "Smith Squat",
    url: `https://api.workoutxapp.com/v1/gifs/0046.gif?api-key=${WORKOUTX_API_KEY}`
  },
  db_rdl: {
    id: "0304",
    name: "Dumbbell RDL",
    url: `https://api.workoutxapp.com/v1/gifs/0304.gif?api-key=${WORKOUTX_API_KEY}`
  },
  smith_rdl: {
    id: "0085",
    name: "Smith Machine RDL",
    url: `https://api.workoutxapp.com/v1/gifs/0085.gif?api-key=${WORKOUTX_API_KEY}`
  },
  reverse_lunge: {
    id: "0381",
    name: "Reverse Lunge",
    url: `https://api.workoutxapp.com/v1/gifs/0381.gif?api-key=${WORKOUTX_API_KEY}`
  },
  walking_lunge: {
    id: "0418",
    name: "Walking Lunge",
    url: `https://api.workoutxapp.com/v1/gifs/0418.gif?api-key=${WORKOUTX_API_KEY}`
  },
  standing_leg_curl: {
    id: "0611",
    name: "Standing Leg Curl",
    url: `https://api.workoutxapp.com/v1/gifs/0611.gif?api-key=${WORKOUTX_API_KEY}`
  },
  seated_calf_raise: {
    id: "0088",
    name: "Seated Calf Raise",
    url: `https://api.workoutxapp.com/v1/gifs/0088.gif?api-key=${WORKOUTX_API_KEY}`
  },
  sissy_squat: {
    id: "0739",
    name: "Sissy Squat",
    url: `https://api.workoutxapp.com/v1/gifs/0739.gif?api-key=${WORKOUTX_API_KEY}`
  },
  machine_crunch: {
    id: "0175",
    name: "Machine Crunch",
    url: `https://api.workoutxapp.com/v1/gifs/0175.gif?api-key=${WORKOUTX_API_KEY}`
  },
  captains_chair: {
    id: "0010",
    name: "Captain's Chair Knee Raise",
    url: `https://api.workoutxapp.com/v1/gifs/0010.gif?api-key=${WORKOUTX_API_KEY}`
  },
  dead_bug: {
    id: "0468",
    name: "Dead Bug",
    url: `https://api.workoutxapp.com/v1/gifs/0468.gif?api-key=${WORKOUTX_API_KEY}`
  }
};

export const getExerciseGifUrl = (exerciseId: string): string => {
  if (EXERCISE_GIFS[exerciseId]) {
    return EXERCISE_GIFS[exerciseId].url;
  }
  // Default to Dumbbell Bench Press GymVisual GIF
  return `https://api.workoutxapp.com/v1/gifs/0289.gif?api-key=${WORKOUTX_API_KEY}`;
};
