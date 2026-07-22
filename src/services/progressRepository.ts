import type { BodyMeasurement, UserProfile } from "../types/workout";

const WEIGHT_LOGS_KEY = "aesthetic_weight_logs";
const USER_PROFILE_KEY = "aesthetic_user_profile";

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: "Vidhu Vanam",
  age: 23,
  heightCm: 183,
  startWeightKg: 110.0,
  currentWeightKg: 98.5,
  targetMilestoneKg: 95.0,
  goal: "Body Recomposition (Fat Loss + Muscle Maintenance/Build)",
  programName: "6-Day Push / Pull / Legs Split"
};

export const INITIAL_WEIGHT_HISTORY: BodyMeasurement[] = [
  { id: "m-1", date: "2026-04-01", weightKg: 110.0, waistCm: 104, chestCm: 112, armsCm: 38, thighCm: 68, notes: "Starting weight" },
  { id: "m-2", date: "2026-05-15", weightKg: 105.2, waistCm: 100, chestCm: 111, armsCm: 38.5, thighCm: 66, notes: "Feeling lighter" },
  { id: "m-3", date: "2026-06-20", weightKg: 103.0, waistCm: 97, chestCm: 110, armsCm: 39, thighCm: 65, notes: "Visible waist reduction" },
  { id: "m-4", date: "2026-07-10", weightKg: 100.1, waistCm: 94.5, chestCm: 110, armsCm: 39.5, thighCm: 64, notes: "Close to double digits" },
  { id: "m-5", date: "2026-07-22", weightKg: 98.5, waistCm: 93.0, chestCm: 110.5, armsCm: 40.0, thighCm: 63.5, notes: "Current body recomp checkpoint" }
];

export class ProgressRepository {
  static getProfile(): UserProfile {
    try {
      const data = localStorage.getItem(USER_PROFILE_KEY);
      return data ? { ...DEFAULT_USER_PROFILE, ...JSON.parse(data) } : DEFAULT_USER_PROFILE;
    } catch (e) {
      return DEFAULT_USER_PROFILE;
    }
  }

  static saveProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
    } catch (e) {
      console.error("Failed to save profile", e);
    }
  }

  static getWeightHistory(): BodyMeasurement[] {
    try {
      const data = localStorage.getItem(WEIGHT_LOGS_KEY);
      return data ? JSON.parse(data) : INITIAL_WEIGHT_HISTORY;
    } catch (e) {
      return INITIAL_WEIGHT_HISTORY;
    }
  }

  static addMeasurement(measurement: Omit<BodyMeasurement, "id">): BodyMeasurement {
    const history = this.getWeightHistory();
    const newEntry: BodyMeasurement = {
      ...measurement,
      id: `m-${Date.now()}`
    };
    const updated = [newEntry, ...history];
    try {
      localStorage.setItem(WEIGHT_LOGS_KEY, JSON.stringify(updated));
      // Update profile current weight if applicable
      const profile = this.getProfile();
      profile.currentWeightKg = measurement.weightKg;
      this.saveProfile(profile);
    } catch (e) {
      console.error("Failed to save weight entry", e);
    }
    return newEntry;
  }
}
