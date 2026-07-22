import urllib.request
import urllib.parse
import json
import time

API_KEY = "wx_c3e4063c241097ae8a5a2c2d6ca28b4c62320d3c9069788bfe630375"

targets = {
  "incline_db_press": "dumbbell incline bench press",
  "machine_chest_press": "chest press",
  "cable_fly": "cable standing fly",
  "flat_db_press": "dumbbell bench press",
  "incline_machine_press": "incline chest press",
  "pec_deck": "butterfly",
  "seated_db_shoulder_press": "dumbbell shoulder press",
  "cable_lateral_raise": "cable lateral raise",
  "machine_shoulder_press": "shoulder press",
  "rope_triceps_pushdown": "cable pushdown",
  "overhead_cable_triceps_ext": "overhead triceps extension",
  "lat_pulldown": "lat pulldown",
  "chest_supported_row": "t-bar row",
  "seated_cable_row": "seated row",
  "straight_arm_pulldown": "straight arm pulldown",
  "reverse_pec_deck": "reverse fly",
  "db_cable_curl": "biceps curl",
  "hammer_curl": "hammer curl",
  "leg_press": "leg press",
  "romanian_deadlift": "romanian deadlift",
  "bulgarian_split_squat": "split squat",
  "leg_curl": "leg curl",
  "calf_raise": "calf raise",
  "hack_squat": "hack squat",
  "leg_extension": "leg extension",
  "cable_crunch": "kneeling crunch",
  "hanging_knee_raise": "knee raise",
  "plank": "plank",
  "assisted_pull_up": "assisted pull-up"
}

matched_map = {}

print("Searching WorkoutX API for exact exercise GIFs...")
for key, q in targets.items():
    encoded_q = urllib.parse.quote(q)
    url = f"https://api.workoutxapp.com/v1/exercises?search={encoded_q}"
    req = urllib.request.Request(url, headers={"X-WorkoutX-Key": API_KEY})
    
    success = False
    for attempt in range(5):
        try:
            res = urllib.request.urlopen(req)
            raw = json.loads(res.read().decode("utf-8"))
            items = raw.get("data", [])
            
            found = None
            for item in items:
                name = item["name"].lower()
                if q.lower() in name or name in q.lower():
                    found = item
                    break
            if not found and items:
                found = items[0]
                
            if found:
                gif_id = found["id"]
                matched_map[key] = {
                    "id": gif_id,
                    "name": found["name"],
                    "gifUrl": f"https://api.workoutxapp.com/v1/gifs/{gif_id}.gif?api-key={API_KEY}"
                }
                print(f"[OK] {key} -> {found['name']} ({gif_id})")
            else:
                print(f"[MISSING] {key} -> Not found")
            success = True
            break
        except urllib.error.HTTPError as e:
            if e.code == 429:
                print(f"Rate limited (429) on {key}, retrying in 2.5s...")
                time.sleep(2.5)
            else:
                print(f"HTTP error {e.code} on {key}")
                break
        except Exception as e:
            print(f"Error on {key}: {e}")
            break
            
    time.sleep(1.2)

with open("exercise_gifs_map.json", "w") as f:
    json.dump(matched_map, f, indent=2)

print("\nFinished! Saved all matched GIFs to exercise_gifs_map.json")
