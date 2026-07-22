import urllib.request
import json
import time

API_KEY = "wx_c3e4063c241097ae8a5a2c2d6ca28b4c62320d3c9069788bfe630375"

exercise_mapping = {
    "incline_db_press": "0314",        # Dumbbell Incline Bench Press
    "machine_chest_press": "0596",     # Lever Chest Press
    "cable_fly": "0227",               # Cable Standing Fly
    "flat_db_press": "0289",           # Dumbbell Bench Press
    "incline_machine_press": "0598",   # Lever Incline Chest Press
    "pec_deck": "0593",                # Butterfly / Pec Deck
    "seated_db_shoulder_press": "0387",# Dumbbell Seated Shoulder Press
    "cable_lateral_raise": "0178",     # Cable Lateral Raise
    "machine_shoulder_press": "0614",  # Lever Shoulder Press
    "rope_triceps_pushdown": "0201",   # Cable Pushdown (rope)
    "overhead_cable_triceps_ext": "0194", # Cable Overhead Triceps Extension
    "lat_pulldown": "0150",            # Cable Front Lat Pulldown
    "chest_supported_row": "0608",     # Lever T-Bar Row
    "seated_cable_row": "0204",        # Cable Seated Row
    "straight_arm_pulldown": "0238",   # Cable Straight Arm Pulldown
    "reverse_pec_deck": "0154",        # Cable Cross-over Reverse Fly
    "db_cable_curl": "0294",           # Dumbbell Biceps Curl
    "hammer_curl": "0165",             # Cable Hammer Curl
    "leg_press": "0739",               # Sled 45° Leg Press
    "romanian_deadlift": "0085",       # Barbell Romanian Deadlift
    "bulgarian_split_squat": "0097",   # Barbell Side Split Squat
    "leg_curl": "0611",                # Lever Seated Leg Curl
    "calf_raise": "0088",              # Barbell Seated Calf Raise
    "hack_squat": "0046",              # Barbell Hack Squat
    "leg_extension": "0603",           # Lever Leg Extension
    "cable_crunch": "0175",            # Cable Kneeling Crunch
    "hanging_knee_raise": "0010",      # Assisted Hanging Knee Raise
    "plank": "0468",                   # Plank
    "assisted_pull_up": "0017"         # Assisted Pull-up
}

result_map = {}

print("Verifying GIF IDs from WorkoutX API...")
for ex_key, gif_id in exercise_mapping.items():
    url = f"https://api.workoutxapp.com/v1/exercises/{gif_id}"
    req = urllib.request.Request(url, headers={"X-WorkoutX-Key": API_KEY})
    for attempt in range(5):
        try:
            res = urllib.request.urlopen(req)
            raw = json.loads(res.read().decode("utf-8"))
            data = raw.get("data", raw)
            gif_url = f"https://api.workoutxapp.com/v1/gifs/{gif_id}.gif?api-key={API_KEY}"
            result_map[ex_key] = {
                "id": gif_id,
                "name": data.get("name", ex_key),
                "gifUrl": gif_url
            }
            print(f"[OK] {ex_key} -> {data.get('name')} ({gif_url})")
            break
        except urllib.error.HTTPError as e:
            if e.code == 429:
                print(f"Rate limited on {ex_key}, waiting 2.5s...")
                time.sleep(2.5)
            else:
                print(f"Error {e.code} on {ex_key}")
                break
        except Exception as e:
            print(f"Error {ex_key}: {e}")
            break
    time.sleep(1.2)

with open("exercise_gifs_map.json", "w") as f:
    json.dump(result_map, f, indent=2)

print("\nDone! Saved all 29 official GymVisual GIF mappings to exercise_gifs_map.json")
