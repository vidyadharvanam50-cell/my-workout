import type { Exercise } from "../types/workout";

export const EXERCISES: Record<string, Exercise> = {
  // CHEST
  incline_db_press: {
    id: "incline_db_press",
    name: "Incline Dumbbell Press",
    category: "Chest",
    primaryMuscles: ["Upper Chest"],
    secondaryMuscles: ["Front Delts", "Triceps"],
    sets: 4,
    repMin: 8,
    repMax: 12,
    restSeconds: 150,
    animationType: "incline_press",
    setup: [
      "Set bench angle to approximately 20–30° (2nd or 3rd notch). Avoid higher angles to keep focus on upper chest rather than front delts.",
      "Sit back firmly, plant your feet flat on the floor, and pull your shoulder blades down and back into the bench.",
      "Kick dumbbells up to shoulder level one knee at a time, keeping wrists neutral and stacked over elbows."
    ],
    execution: [
      "Press the dumbbells up smoothly in a slight arc until arms are extended without locking out elbows aggressively at the top.",
      "Lower under control over 2 seconds along a diagonal path (elbows ~45° to your torso).",
      "Lower until dumbbells are near upper chest level, feeling a deep stretch in the upper clavicular fibers.",
      "Press upward forcefully using your upper chest while maintaining shoulder blade retraction throughout."
    ],
    breathing: ["Inhale slowly on the way down", "Exhale forcefully as you press upward past the sticking point"],
    tempo: "2-0-1-0 (2s down, 0s hold bottom, 1s up, 0s pause top)",
    cues: [
      "Bench at 20–30° incline",
      "Shoulder blades pinned back & down",
      "Lower under control to upper chest",
      "Keep wrists stacked vertically over elbows",
      "Press without bouncing"
    ],
    mistakes: [
      "Excessive bench angle (>45°) turning it into a shoulder press",
      "Elbows flared directly sideways at 90°, putting stress on shoulders",
      "Bouncing at the bottom of the movement",
      "Shoulders rolling forward at the top of the press",
      "Dumbbells crashing together forcefully at the top"
    ],
    safetyNotes: ["Stop the exercise if you feel sharp anterior shoulder pinch or pain."],
    alternatives: [
      {
        exerciseId: "incline_machine_press",
        name: "Incline Machine Press",
        reason: "Excellent fixed bar path when stability or shoulder comfort is desired.",
        similarity: 5,
        equipment: ["Plate-Loaded / Selectorized Machine"]
      },
      {
        exerciseId: "smith_incline_press",
        name: "Smith Machine Incline Press",
        reason: "Great when training heavy without a spotter.",
        similarity: 5,
        equipment: ["Smith Machine", "Incline Bench"]
      },
      {
        exerciseId: "low_to_high_cable_press",
        name: "Low-to-High Cable Press",
        reason: "Provides continuous tension across the entire range of motion.",
        similarity: 4,
        equipment: ["Cable Station"]
      }
    ]
  },

  machine_chest_press: {
    id: "machine_chest_press",
    name: "Machine Chest Press",
    category: "Chest",
    primaryMuscles: ["Mid/Lower Chest"],
    secondaryMuscles: ["Front Delts", "Triceps"],
    sets: 3,
    repMin: 8,
    repMax: 12,
    restSeconds: 120,
    animationType: "chest_press",
    setup: [
      "Adjust seat height so handles align with mid-chest level when seated.",
      "Set foot bar/lever to bring handles slightly forward for safe shoulder positioning.",
      "Grip handles firmly with neutral wrists and keep chest lifted with back pressed flat against pad."
    ],
    execution: [
      "Drive forward through the heels of your hands using your pectoral muscles.",
      "Extend your arms fully without locking out elbows or shrugging shoulders up.",
      "Return slowly over 2–3 seconds until you feel a comfortable chest stretch."
    ],
    breathing: ["Inhale as you bring handles back", "Exhale as you push forward"],
    tempo: "2-1-1-0",
    cues: ["Keep chest puffed up high", "Drive through mid-chest", "Control the negative"],
    mistakes: [
      "Seat set too high, pushing down into shoulders",
      "Shoulders lifting or rounding off the back pad",
      "Slamming machine weights at bottom"
    ],
    alternatives: [
      {
        exerciseId: "flat_db_press",
        name: "Flat Dumbbell Press",
        reason: "Classic dumbbell variation allowing natural wrist/elbow freedom.",
        similarity: 5,
        equipment: ["Flat Bench", "Dumbbells"]
      },
      {
        exerciseId: "smith_bench_press",
        name: "Smith Machine Bench Press",
        reason: "Fixed plane pressing for maximum chest overload.",
        similarity: 5,
        equipment: ["Smith Machine", "Bench"]
      }
    ]
  },

  cable_fly: {
    id: "cable_fly",
    name: "Cable Chest Fly",
    category: "Chest",
    primaryMuscles: ["Mid/Lower Chest"],
    secondaryMuscles: ["Front Delts"],
    sets: 2,
    repMin: 12,
    repMax: 15,
    restSeconds: 90,
    animationType: "cable_fly",
    setup: [
      "Set pulleys around chest or slightly above shoulder level with D-handles attached.",
      "Grab handles, take one step forward into a staggered stance, and lean forward slightly.",
      "Keep a slight bend in your elbows and puff your chest outward."
    ],
    execution: [
      "Bring hands together in a hugging motion, crossing wrists slightly at peak contraction.",
      "Squeeze your chest tightly for 1 second at the center.",
      "Allow cables to pull arms back under stretch while maintaining fixed elbow angle."
    ],
    tempo: "2-1-1-1",
    cues: ["Think about hugging a wide tree", "Maintain soft bend in elbows", "Squeeze chest at center"],
    mistakes: ["Turning fly into a press by flexing elbows", "Letting shoulders roll inward"],
    alternatives: [
      {
        exerciseId: "pec_deck",
        name: "Pec Deck Machine",
        reason: "Constant machine guidance isolating chest without stabilizer fatigue.",
        similarity: 5,
        equipment: ["Pec Deck Machine"]
      },
      {
        exerciseId: "db_fly",
        name: "Dumbbell Fly",
        reason: "Free-weight stretch variation for chest isolation.",
        similarity: 4,
        equipment: ["Flat Bench", "Dumbbells"]
      }
    ]
  },

  flat_db_press: {
    id: "flat_db_press",
    name: "Flat Dumbbell Press",
    category: "Chest",
    primaryMuscles: ["Mid/Lower Chest"],
    secondaryMuscles: ["Front Delts", "Triceps"],
    sets: 3,
    repMin: 8,
    repMax: 12,
    restSeconds: 120,
    animationType: "chest_press",
    setup: [
      "Sit on flat bench with dumbbells resting on thighs.",
      "Lie back, kicking dumbbells up to position above chest with arch in lower back and feet planted."
    ],
    execution: [
      "Lower dumbbells slowly toward outer chest level, keeping elbows slightly tucked at ~45°.",
      "Press upward until arms are straight, squeezing chest at the top."
    ],
    cues: ["Arch upper back slightly", "Plant feet firmly", "Control descent"],
    mistakes: ["Elbows flared 90°", "Wrists bending backward under weight"],
    alternatives: [
      {
        exerciseId: "barbell_bench_press",
        name: "Barbell Bench Press",
        reason: "Standard heavy compound exercise.",
        similarity: 5,
        equipment: ["Barbell", "Bench"]
      },
      {
        exerciseId: "machine_chest_press",
        name: "Machine Chest Press",
        reason: "Controlled press alternative.",
        similarity: 5,
        equipment: ["Chest Press Machine"]
      }
    ]
  },

  incline_machine_press: {
    id: "incline_machine_press",
    name: "Incline Machine Press",
    category: "Chest",
    primaryMuscles: ["Upper Chest"],
    secondaryMuscles: ["Front Delts", "Triceps"],
    sets: 3,
    repMin: 8,
    repMax: 12,
    restSeconds: 120,
    animationType: "incline_press",
    setup: ["Adjust seat height so handles line up right below collarbone level."],
    execution: ["Drive handles upward along guided path, squeeze upper chest at top."],
    cues: ["Keep head back against pad", "Press through upper chest"],
    mistakes: ["Seat set too low causing shoulder strain"],
    alternatives: [
      {
        exerciseId: "incline_db_press",
        name: "Incline Dumbbell Press",
        reason: "Free weight upper chest press.",
        similarity: 5,
        equipment: ["Dumbbells", "Incline Bench"]
      }
    ]
  },

  pec_deck: {
    id: "pec_deck",
    name: "Pec Deck Machine",
    category: "Chest",
    primaryMuscles: ["Mid/Lower Chest"],
    secondaryMuscles: ["Front Delts"],
    sets: 2,
    repMin: 12,
    repMax: 15,
    restSeconds: 90,
    animationType: "cable_fly",
    setup: ["Adjust seat height so arms are parallel to floor when holding handles."],
    execution: ["Sweep handles together in front of chest, hold squeeze 1 second, control return."],
    cues: ["Chest out", "Squeeze pectoral handles together"],
    mistakes: ["Over-stretching past comfortable shoulder flexibility"],
    alternatives: [
      {
        exerciseId: "cable_fly",
        name: "Cable Chest Fly",
        reason: "Cable fly variation.",
        similarity: 5,
        equipment: ["Cable Machine"]
      }
    ]
  },

  // SHOULDERS
  seated_db_shoulder_press: {
    id: "seated_db_shoulder_press",
    name: "Seated Dumbbell Shoulder Press",
    category: "Shoulders",
    primaryMuscles: ["Front Delts"],
    secondaryMuscles: ["Side Delts", "Triceps", "Upper Back"],
    sets: 3,
    repMin: 8,
    repMax: 12,
    restSeconds: 120,
    animationType: "shoulder_press",
    setup: [
      "Set upright bench back to 80–85° (slightly off 90° for comfort).",
      "Sit back firmly, hoist dumbbells to ear height with palms facing slightly forward."
    ],
    execution: [
      "Press dumbbells straight up overhead until arms reach full extension.",
      "Lower dumbbells smoothly over 2 seconds until hands reach ear/chin height."
    ],
    cues: ["Bench at 80–85°", "Wrists over elbows", "Press overhead smoothly"],
    mistakes: ["Arching lower back excessively", "Flaring elbows completely to sides"],
    alternatives: [
      {
        exerciseId: "machine_shoulder_press",
        name: "Machine Shoulder Press",
        reason: "Guided, safer alternative for maximum deltoid loading.",
        similarity: 5,
        equipment: ["Shoulder Press Machine"]
      },
      {
        exerciseId: "arnold_press",
        name: "Arnold Press",
        reason: "Adds rotational movement targeting front and side delts.",
        similarity: 4,
        equipment: ["Bench", "Dumbbells"]
      }
    ]
  },

  cable_lateral_raise: {
    id: "cable_lateral_raise",
    name: "Cable Lateral Raise",
    category: "Shoulders",
    primaryMuscles: ["Side Delts"],
    secondaryMuscles: ["Rhomboids/Traps"],
    sets: 4,
    repMin: 12,
    repMax: 20,
    restSeconds: 90,
    animationType: "lateral_raise",
    setup: [
      "Set cable pulley to lowest height setting.",
      "Stand sideways or reach across body to grip cable D-handle without wrist attachment."
    ],
    execution: [
      "Raise arm out to the side until elbow is at shoulder level.",
      "Hold contraction for a fraction of a second, then lower slowly back across body."
    ],
    cues: ["Lead with elbow", "Pour the water jug motion at top", "Keep shoulder down"],
    mistakes: ["Using momentum/swinging torso", "Shrugging traps up to neck"],
    alternatives: [
      {
        exerciseId: "db_lateral_raise",
        name: "Dumbbell Lateral Raise",
        reason: "Standard free-weight side delt isolation.",
        similarity: 5,
        equipment: ["Dumbbells"]
      },
      {
        exerciseId: "machine_lateral_raise",
        name: "Machine Lateral Raise",
        reason: "Machine fixed tension lateral raise.",
        similarity: 5,
        equipment: ["Lateral Raise Machine"]
      }
    ]
  },

  machine_shoulder_press: {
    id: "machine_shoulder_press",
    name: "Machine Shoulder Press",
    category: "Shoulders",
    primaryMuscles: ["Front Delts"],
    secondaryMuscles: ["Side Delts", "Triceps"],
    sets: 3,
    repMin: 8,
    repMax: 12,
    restSeconds: 120,
    animationType: "shoulder_press",
    setup: ["Adjust seat height so handles begin near chin/shoulder height."],
    execution: ["Drive handles straight overhead, lower controlled to collarbone level."],
    cues: ["Keep core tight", "Press smoothly overhead"],
    mistakes: ["Flaring elbows excessively forward or back"],
    alternatives: [
      {
        exerciseId: "seated_db_shoulder_press",
        name: "Seated Dumbbell Shoulder Press",
        reason: "Free-weight shoulder press.",
        similarity: 5,
        equipment: ["Dumbbells", "Bench"]
      }
    ]
  },

  // TRICEPS
  rope_triceps_pushdown: {
    id: "rope_triceps_pushdown",
    name: "Rope Triceps Pushdown",
    category: "Triceps",
    primaryMuscles: ["Triceps"],
    secondaryMuscles: [],
    sets: 3,
    repMin: 10,
    repMax: 15,
    restSeconds: 90,
    animationType: "triceps_pushdown",
    setup: [
      "Attach rope attachment to high cable pulley.",
      "Grip rope ends, stand close to cable, tuck upper arms firmly against your torso."
    ],
    execution: [
      "Push rope down forcefully by extending your elbows.",
      "At full lockout, spread rope ends outward slightly to fully flex triceps lateral head.",
      "Allow elbows to flex slowly back up to 90° angle while upper arms stay glued to ribs."
    ],
    cues: ["Pin elbows to ribs", "Spread rope ends at bottom", "Control top flex"],
    mistakes: ["Elbows drifting forward and back like a row", "Hunching shoulders forward"],
    alternatives: [
      {
        exerciseId: "straight_bar_pushdown",
        name: "Straight-Bar Pushdown",
        reason: "Allows heavier weight pressing for triceps strength.",
        similarity: 5,
        equipment: ["Cable Station", "Straight Bar"]
      },
      {
        exerciseId: "v_bar_pushdown",
        name: "V-Bar Pushdown",
        reason: "Comfortable wrist position for triceps press.",
        similarity: 5,
        equipment: ["Cable Station", "V-Bar"]
      }
    ]
  },

  overhead_cable_triceps_ext: {
    id: "overhead_cable_triceps_ext",
    name: "Overhead Cable Triceps Extension",
    category: "Triceps",
    primaryMuscles: ["Triceps"],
    secondaryMuscles: [],
    sets: 2,
    repMin: 12,
    repMax: 15,
    restSeconds: 90,
    animationType: "overhead_triceps",
    setup: [
      "Set cable pulley around chest/waist height with rope attached.",
      "Turn away from pulley, overhead rope behind neck, stagger feet for balance."
    ],
    execution: [
      "Extend arms forward and upward until elbows are completely straight.",
      "Bend elbows slowly back behind head to get a deep stretch on triceps long head."
    ],
    cues: ["Keep elbows tucked toward ears", "Deep stretch behind head", "Full extension"],
    mistakes: ["Flaring elbows wide open", "Arching lower back violently"],
    alternatives: [
      {
        exerciseId: "db_overhead_ext",
        name: "Dumbbell Overhead Extension",
        reason: "Dumbbell alternative for triceps long head stretch.",
        similarity: 5,
        equipment: ["Dumbbell", "Bench"]
      },
      {
        exerciseId: "ez_skull_crusher",
        name: "EZ-Bar Skull Crusher",
        reason: "Classic lying triceps overhead extension.",
        similarity: 4,
        equipment: ["EZ-Bar", "Bench"]
      }
    ]
  },

  // BACK
  lat_pulldown: {
    id: "lat_pulldown",
    name: "Lat Pulldown",
    category: "Back",
    primaryMuscles: ["Lats"],
    secondaryMuscles: ["Upper Back", "Biceps", "Rear Delts"],
    sets: 4,
    repMin: 8,
    repMax: 12,
    restSeconds: 120,
    animationType: "lat_pulldown",
    setup: [
      "Adjust thigh pad so legs are locked firmly under pads with feet flat on floor.",
      "Grip wide bar with overhand grip slightly wider than shoulder width.",
      "Lean torso back very slightly (10–15°) and lift chest."
    ],
    execution: [
      "Pull bar down toward upper chest by driving elbows down and back toward hip pockets.",
      "Squeeze lats forcefully at the bottom position near upper chest.",
      "Control bar back up until lats reach a full stretch overhead."
    ],
    cues: ["Drive elbows down to hip pockets", "Pull to upper collarbone", "Control stretch up"],
    mistakes: [
      "Leaning back excessively (>45°) turning it into a row",
      "Pulling bar behind neck",
      "Using momentum to jerk weight down"
    ],
    alternatives: [
      {
        exerciseId: "assisted_pull_up",
        name: "Assisted Pull-Up",
        reason: "Bodyweight pullup movement pattern with counterweight assistance.",
        similarity: 5,
        equipment: ["Assisted Machine"]
      },
      {
        exerciseId: "neutral_pulldown",
        name: "Neutral-Grip Pulldown",
        reason: "Easier on shoulders with heavy lat focus.",
        similarity: 5,
        equipment: ["V-Bar / Neutral Handle"]
      }
    ]
  },

  chest_supported_row: {
    id: "chest_supported_row",
    name: "Chest-Supported Row",
    category: "Back",
    primaryMuscles: ["Upper Back", "Rhomboids/Traps"],
    secondaryMuscles: ["Lats", "Biceps", "Rear Delts"],
    sets: 3,
    repMin: 8,
    repMax: 12,
    restSeconds: 120,
    animationType: "row",
    setup: [
      "Set incline bench or machine pad to chest height.",
      "Rest sternum flat on pad, let arms hang straight down holding handles or dumbbells."
    ],
    execution: [
      "Pull elbows back past torso while squeezing shoulder blades together tightly.",
      "Hold squeeze for 1 second at top, then lower with control."
    ],
    cues: ["Chest glued to pad", "Pull elbows past body", "Squeeze upper back"],
    mistakes: ["Lifting sternum off pad using lower back momentum"],
    alternatives: [
      {
        exerciseId: "t_bar_row",
        name: "T-Bar Row",
        reason: "Heavy compound rowing for back thickness.",
        similarity: 5,
        equipment: ["T-Bar Landmine"]
      },
      {
        exerciseId: "plate_loaded_row",
        name: "Plate-Loaded Machine Row",
        reason: "Unilateral or bilateral machine row.",
        similarity: 5,
        equipment: ["Plate-Loaded Machine"]
      }
    ]
  },

  seated_cable_row: {
    id: "seated_cable_row",
    name: "Seated Cable Row",
    category: "Back",
    primaryMuscles: ["Upper Back", "Lats"],
    secondaryMuscles: ["Biceps", "Rear Delts"],
    sets: 3,
    repMin: 10,
    repMax: 12,
    restSeconds: 120,
    animationType: "row",
    setup: [
      "Sit on cable row bench, place feet on footrests with slight knee bend.",
      "Grip close-grip V-bar attachment, sit upright with chest lifted."
    ],
    execution: [
      "Pull handle toward belly button, driving elbows backward.",
      "Keep torso stationary without rocking violently back and forth.",
      "Extend arms forward to allow lats to stretch."
    ],
    cues: ["Pull handle to navel", "Keep upright torso", "Squeeze shoulder blades"],
    mistakes: ["Excessive torso sway and lower back swinging"],
    alternatives: [
      {
        exerciseId: "machine_row",
        name: "Machine Row",
        reason: "Fixed path row isolation.",
        similarity: 5,
        equipment: ["Seated Machine Row"]
      },
      {
        exerciseId: "single_arm_cable_row",
        name: "Single-Arm Cable Row",
        reason: "Great unilateral lat contraction.",
        similarity: 4,
        equipment: ["Cable Station"]
      }
    ]
  },

  straight_arm_pulldown: {
    id: "straight_arm_pulldown",
    name: "Straight-Arm Cable Pulldown",
    category: "Back",
    primaryMuscles: ["Lats"],
    secondaryMuscles: ["Triceps", "Abs/Core"],
    sets: 2,
    repMin: 12,
    repMax: 15,
    restSeconds: 90,
    animationType: "pulldown",
    setup: [
      "Attach straight bar or rope to high pulley.",
      "Grip bar with overhand grip, step back 2 feet, tilt hips back into slight lean."
    ],
    execution: [
      "Keeping elbows soft but fixed straight, sweep bar down in an arc to thighs.",
      "Squeeze lats hard at bottom, return bar slowly overhead."
    ],
    cues: ["Keep arms straight with soft elbow", "Pull down to thighs", "Feel lat stretch at top"],
    mistakes: ["Bending elbows and turning into a triceps pushdown"],
    alternatives: [
      {
        exerciseId: "cable_pullover",
        name: "Cable Pullover",
        reason: "Bench pullover lat variation.",
        similarity: 5,
        equipment: ["Bench", "Cable / DB"]
      }
    ]
  },

  // REAR DELTS
  reverse_pec_deck: {
    id: "reverse_pec_deck",
    name: "Reverse Pec Deck",
    category: "Rear Delts",
    primaryMuscles: ["Rear Delts"],
    secondaryMuscles: ["Upper Back", "Rhomboids/Traps"],
    sets: 3,
    repMin: 12,
    repMax: 20,
    restSeconds: 90,
    animationType: "rear_delt_fly",
    setup: [
      "Sit facing the machine pad with handles set to rear setting.",
      "Grip handles with neutral or overhand grip at shoulder height."
    ],
    execution: [
      "Sweep handles backward in a wide arc until arms are inline with shoulders.",
      "Focus on driving backward with rear delts rather than squeezing traps."
    ],
    cues: ["Lead with back of elbows", "Keep chest against pad", "Pinkies back"],
    mistakes: ["Shrugging shoulders up into traps"],
    alternatives: [
      {
        exerciseId: "cable_rear_delt_fly",
        name: "Cable Rear-Delt Fly",
        reason: "Cross cable rear delt isolation.",
        similarity: 5,
        equipment: ["Cable Station"]
      },
      {
        exerciseId: "face_pull",
        name: "Rope Face Pull",
        reason: "Excellent for rear delts and rotator cuff posture.",
        similarity: 4,
        equipment: ["Cable Station", "Rope"]
      }
    ]
  },

  // BICEPS
  db_cable_curl: {
    id: "db_cable_curl",
    name: "Dumbbell / Cable Biceps Curl",
    category: "Biceps",
    primaryMuscles: ["Biceps"],
    secondaryMuscles: ["Brachialis"],
    sets: 3,
    repMin: 10,
    repMax: 15,
    restSeconds: 90,
    animationType: "biceps_curl",
    setup: ["Stand upright holding dumbbells or low cable handles at side with palms forward."],
    execution: [
      "Curl weights up toward shoulders keeping upper arms pinned at sides.",
      "Squeeze biceps firmly at top, lower slowly over 2 seconds."
    ],
    cues: ["Elbows locked to ribs", "Full range stretch at bottom", "Squeeze at top"],
    mistakes: ["Swinging body forward for momentum"],
    alternatives: [
      {
        exerciseId: "ez_bar_curl",
        name: "EZ-Bar Curl",
        reason: "Heavy wrist-friendly biceps bar curl.",
        similarity: 5,
        equipment: ["EZ-Bar"]
      },
      {
        exerciseId: "preacher_curl",
        name: "Preacher Curl",
        reason: "Strict isolated biceps curl on pad.",
        similarity: 5,
        equipment: ["Preacher Bench", "Bar/DB"]
      }
    ]
  },

  hammer_curl: {
    id: "hammer_curl",
    name: "Hammer Curl",
    category: "Biceps",
    primaryMuscles: ["Brachialis"],
    secondaryMuscles: ["Biceps"],
    sets: 2,
    repMin: 10,
    repMax: 15,
    restSeconds: 90,
    animationType: "biceps_curl",
    setup: ["Stand holding dumbbells at sides with palms facing inward (neutral grip)."],
    execution: ["Curl dumbbells straight up toward shoulders in neutral grip, lower with control."],
    cues: ["Neutral palms", "Build arm thickness / brachialis"],
    mistakes: ["Swinging elbows forward"],
    alternatives: [
      {
        exerciseId: "rope_hammer_curl",
        name: "Rope Cable Hammer Curl",
        reason: "Continuous cable tension hammer curl.",
        similarity: 5,
        equipment: ["Cable Station", "Rope"]
      }
    ]
  },

  // LEGS
  leg_press: {
    id: "leg_press",
    name: "45° Leg Press",
    category: "Legs",
    primaryMuscles: ["Quads"],
    secondaryMuscles: ["Glutes", "Hamstrings"],
    sets: 4,
    repMin: 8,
    repMax: 12,
    restSeconds: 150,
    animationType: "leg_press",
    setup: [
      "Sit in leg press seat with lower back and hips pressed completely flat against backrest.",
      "Place feet shoulder-width apart in middle of sled platform."
    ],
    execution: [
      "Release safety bars, lower sled down until knees reach 90° bend without hips lifting off seat.",
      "Press platform back up through mid-foot and heels without locking knees aggressively."
    ],
    cues: ["Keep lower back flat against pad", "Lower knees to 90°", "Do NOT lock knees"],
    mistakes: [
      "Allowing tailbone/hips to curl up off seat at bottom (butt wink)",
      "Locking knees out with force at the top",
      "Knees caving inward (valgus collapse)"
    ],
    alternatives: [
      {
        exerciseId: "hack_squat",
        name: "Hack Squat Machine",
        reason: "Deep quad loading machine squat.",
        similarity: 5,
        equipment: ["Hack Squat Machine"]
      },
      {
        exerciseId: "goblet_squat",
        name: "Dumbbell Goblet Squat",
        reason: "Accessible free-weight quad squat option.",
        similarity: 4,
        equipment: ["Dumbbell / Kettlebell"]
      }
    ]
  },

  romanian_deadlift: {
    id: "romanian_deadlift",
    name: "Romanian Deadlift (RDL)",
    category: "Legs",
    primaryMuscles: ["Hamstrings"],
    secondaryMuscles: ["Glutes", "Upper Back"],
    sets: 3,
    repMin: 8,
    repMax: 12,
    restSeconds: 150,
    animationType: "rdl",
    setup: [
      "Hold dumbbells or barbell in front of thighs with overhand grip.",
      "Stand tall, feet hip-width apart, shoulders back, slight soft bend in knees."
    ],
    execution: [
      "Push hips straight backward as if touching a wall behind you with your glutes.",
      "Lower weight along shins keeping back completely flat and chest open.",
      "Stop when hamstrings reach full stretch (usually mid-shin height), then drive hips forward to stand."
    ],
    cues: ["Hinge at hips, push butt back", "Keep weights scraping thighs", "Flat spine"],
    mistakes: [
      "Rounding spine/lower back",
      "Squatting down by bending knees excessively",
      "Lowering past hamstring flexibility"
    ],
    safetyNotes: ["Keep core braced hard; do not allow lower back to round under tension."],
    alternatives: [
      {
        exerciseId: "db_rdl",
        name: "Dumbbell RDL",
        reason: "Allows free hand positioning for hamstrings.",
        similarity: 5,
        equipment: ["Dumbbells"]
      },
      {
        exerciseId: "smith_rdl",
        name: "Smith Machine RDL",
        reason: "Fixed bar path for hamstring hinge isolation.",
        similarity: 5,
        equipment: ["Smith Machine"]
      }
    ]
  },

  bulgarian_split_squat: {
    id: "bulgarian_split_squat",
    name: "Bulgarian Split Squat",
    category: "Legs",
    primaryMuscles: ["Quads", "Glutes"],
    secondaryMuscles: ["Hamstrings"],
    sets: 3,
    repMin: 8,
    repMax: 10,
    restSeconds: 120,
    animationType: "split_squat",
    setup: [
      "Stand ~2 feet in front of bench, place top of rear foot flat on bench.",
      "Hold dumbbells at sides or bodyweight for warm-up."
    ],
    execution: [
      "Descend vertically by bending front knee until front thigh is parallel to floor.",
      "Drive through front heel to return to top position."
    ],
    cues: ["Drive through front heel", "Stay balanced", "Control descent"],
    mistakes: ["Front foot positioned too close to bench"],
    alternatives: [
      {
        exerciseId: "reverse_lunge",
        name: "Reverse Lunge",
        reason: "Easier balance while training unilateral leg strength.",
        similarity: 5,
        equipment: ["Dumbbells"]
      },
      {
        exerciseId: "walking_lunge",
        name: "Walking Lunge",
        reason: "Dynamic leg builder.",
        similarity: 4,
        equipment: ["Dumbbells"]
      }
    ]
  },

  leg_curl: {
    id: "leg_curl",
    name: "Seated / Lying Leg Curl",
    category: "Legs",
    primaryMuscles: ["Hamstrings"],
    secondaryMuscles: ["Calves"],
    sets: 3,
    repMin: 10,
    repMax: 15,
    restSeconds: 90,
    animationType: "leg_curl",
    setup: ["Adjust machine leg pad so it rests right above back of ankles/Achilles."],
    execution: ["Curl pad toward glutes forcefully, squeeze hamstrings 1s, lower slowly."],
    cues: ["Keep hips pressed into pad", "Squeeze hamstrings tight at peak"],
    mistakes: ["Hips lifting off bench when pulling heavy weight"],
    alternatives: [
      {
        exerciseId: "standing_leg_curl",
        name: "Standing Leg Curl",
        reason: "Single leg hamstring isolation.",
        similarity: 5,
        equipment: ["Machine"]
      }
    ]
  },

  calf_raise: {
    id: "calf_raise",
    name: "Calf Raise",
    category: "Legs",
    primaryMuscles: ["Calves"],
    secondaryMuscles: [],
    sets: 3,
    repMin: 10,
    repMax: 15,
    restSeconds: 90,
    animationType: "calf_raise",
    setup: ["Place balls of feet on step/block with heels hanging off edge."],
    execution: ["Lower heels down into deep stretch, drive up onto big toes for peak squeeze."],
    cues: ["Pause 1s at deep stretch bottom", "Rise all the way onto toes"],
    mistakes: ["Bouncing rapidly without stretching"],
    alternatives: [
      {
        exerciseId: "seated_calf_raise",
        name: "Seated Calf Raise",
        reason: "Targets soleus calf muscle.",
        similarity: 5,
        equipment: ["Seated Calf Machine"]
      }
    ]
  },

  hack_squat: {
    id: "hack_squat",
    name: "Hack Squat Machine",
    category: "Legs",
    primaryMuscles: ["Quads"],
    secondaryMuscles: ["Glutes"],
    sets: 3,
    repMin: 8,
    repMax: 12,
    restSeconds: 150,
    animationType: "hack_squat",
    setup: ["Place shoulders under pads, back flat against backrest, feet shoulder-width."],
    execution: ["Release lock, lower sled deep until thighs break parallel, drive back up."],
    cues: ["Back glued to pad", "Deep quad flex", "Smooth lockout"],
    mistakes: ["Hips lifting off pad"],
    alternatives: [
      {
        exerciseId: "leg_press",
        name: "45° Leg Press",
        reason: "Heavy quad sled press alternative.",
        similarity: 5,
        equipment: ["Leg Press Machine"]
      }
    ]
  },

  leg_extension: {
    id: "leg_extension",
    name: "Leg Extension Machine",
    category: "Legs",
    primaryMuscles: ["Quads"],
    secondaryMuscles: [],
    sets: 3,
    repMin: 12,
    repMax: 15,
    restSeconds: 90,
    animationType: "leg_extension",
    setup: ["Adjust backrest so knees align with machine pivot axis."],
    execution: ["Extend legs straight up, squeeze quads hard at top 1s, lower slowly."],
    cues: ["Lock hips in seat", "Squeeze quads top"],
    mistakes: ["Swinging knees"],
    alternatives: [
      {
        exerciseId: "sissy_squat",
        name: "Sissy Squat Progression",
        reason: "Bodyweight quad isolation.",
        similarity: 4,
        equipment: ["Bodyweight"]
      }
    ]
  },

  // CORE
  cable_crunch: {
    id: "cable_crunch",
    name: "Cable Rope Crunch",
    category: "Core",
    primaryMuscles: ["Abs/Core"],
    secondaryMuscles: ["Obliques"],
    sets: 3,
    repMin: 12,
    repMax: 15,
    restSeconds: 90,
    animationType: "crunch",
    setup: [
      "Kneel on floor facing high cable pulley with rope attachment held at sides of head."
    ],
    execution: [
      "Flex abs to curl ribcage down toward pelvis, crunching spine inward.",
      "Squeeze abs hard at bottom, return slowly under control without pulling with arms."
    ],
    cues: ["Curl ribcage to hips", "Do not pull with arms", "Exhale all air at bottom"],
    mistakes: ["Sitting hips backward onto heels instead of flexing abs"],
    alternatives: [
      {
        exerciseId: "machine_crunch",
        name: "Machine Ab Crunch",
        reason: "Guided machine ab crunch.",
        similarity: 5,
        equipment: ["Ab Machine"]
      }
    ]
  },

  hanging_knee_raise: {
    id: "hanging_knee_raise",
    name: "Hanging Knee / Leg Raise",
    category: "Core",
    primaryMuscles: ["Abs/Core"],
    secondaryMuscles: ["Obliques"],
    sets: 3,
    repMin: 8,
    repMax: 15,
    restSeconds: 90,
    animationType: "knee_raise",
    setup: ["Hang from pull-up bar or rest arms in Captain's Chair station."],
    execution: ["Curl knees up toward chest by tilting pelvis upward, pause 1s at top, lower slowly."],
    cues: ["Tilt pelvis upward", "Control legs down without swinging"],
    mistakes: ["Swinging body back and forth with momentum"],
    alternatives: [
      {
        exerciseId: "captains_chair",
        name: "Captain's Chair Knee Raise",
        reason: "Arm-supported lower ab raise.",
        similarity: 5,
        equipment: ["Captain's Chair"]
      }
    ]
  },

  plank: {
    id: "plank",
    name: "Forearm Plank",
    category: "Core",
    primaryMuscles: ["Abs/Core"],
    secondaryMuscles: ["Obliques", "Glutes"],
    sets: 3,
    durationSeconds: 45,
    restSeconds: 60,
    animationType: "plank",
    setup: ["Place forearms on mat shoulder-width apart, extend legs straight back."],
    execution: ["Brace core, squeeze glutes, keep body in straight line from head to heels."],
    cues: ["Don't let hips sag", "Squeeze glutes and abs hard", "Breathe steadily"],
    mistakes: ["Hips sagging down or piking up in air"],
    alternatives: [
      {
        exerciseId: "dead_bug",
        name: "Dead Bug",
        reason: "Anti-extension core builder.",
        similarity: 4,
        equipment: ["Mat"]
      }
    ]
  },

  assisted_pull_up: {
    id: "assisted_pull_up",
    name: "Assisted Pull-Up",
    category: "Back",
    primaryMuscles: ["Lats"],
    secondaryMuscles: ["Biceps", "Upper Back"],
    sets: 3,
    repMin: 6,
    repMax: 10,
    restSeconds: 120,
    animationType: "lat_pulldown",
    setup: ["Set pin counterweight on machine pad, grip handles slightly wider than shoulders."],
    execution: ["Kneel on pad, pull chest up to bar driving elbows to hips, lower controlled."],
    cues: ["Chest to bar", "Drive elbows down"],
    mistakes: ["Swinging torso"],
    alternatives: [
      {
        exerciseId: "lat_pulldown",
        name: "Lat Pulldown",
        reason: "Lat pulldown variation.",
        similarity: 5,
        equipment: ["Lat Pulldown Machine"]
      }
    ]
  }
};
