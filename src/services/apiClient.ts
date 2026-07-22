import { supabase, BACKEND_API_BASE } from "./supabaseClient";
import type { UserProfile, WorkoutSessionLog, BodyMeasurement } from "../types/workout";

export class ApiClient {
  // Fetch user profile from Supabase or Local API
  static async getProfile(): Promise<UserProfile> {
    try {
      const { data, error } = await supabase.from("profiles").select("*").limit(1).single();
      if (data && !error) {
        return {
          name: data.name || "Vidhu Vanam",
          age: data.age || 23,
          heightCm: data.height_cm || 183,
          startWeightKg: data.start_weight_kg || 110.0,
          currentWeightKg: data.current_weight_kg || 98.5,
          targetMilestoneKg: data.target_milestone_kg || 95.0,
          goal: data.goal || "Body Recomposition (Fat Loss + Muscle Maintenance/Build)",
          programName: data.program_name || "6-Day Push / Pull / Legs Split"
        };
      }
    } catch (e) {
      console.warn("Supabase profile fetch fallback to Express API");
    }

    try {
      const res = await fetch(`${BACKEND_API_BASE}/profile`);
      if (res.ok) return await res.json();
    } catch (e) {
      // Offline fallback
    }

    const local = localStorage.getItem("aesthetic_user_profile");
    return local ? JSON.parse(local) : {
      name: "Vidhu Vanam",
      age: 23,
      heightCm: 183,
      startWeightKg: 110.0,
      currentWeightKg: 98.5,
      targetMilestoneKg: 95.0,
      goal: "Body Recomposition (Fat Loss + Muscle Maintenance/Build)",
      programName: "6-Day Push / Pull / Legs Split"
    };
  }

  // Save profile to Supabase & Local API
  static async saveProfile(profile: UserProfile): Promise<void> {
    localStorage.setItem("aesthetic_user_profile", JSON.stringify(profile));

    try {
      await supabase.from("profiles").upsert({
        name: profile.name,
        age: profile.age,
        height_cm: profile.heightCm,
        start_weight_kg: profile.startWeightKg,
        current_weight_kg: profile.currentWeightKg,
        target_milestone_kg: profile.targetMilestoneKg,
        goal: profile.goal,
        program_name: profile.programName,
        updated_at: new Date().toISOString()
      });
    } catch (e) {
      console.warn("Supabase upsert pending...");
    }

    try {
      await fetch(`${BACKEND_API_BASE}/profile`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile)
      });
    } catch (e) {
      console.warn("Express API sync pending...");
    }
  }

  // Save workout history
  static async saveSession(session: WorkoutSessionLog): Promise<void> {
    try {
      await supabase.from("workout_history").upsert({
        id: session.id,
        day: session.day,
        date: session.date,
        completed_at: session.endTime || new Date().toISOString(),
        exercise_logs: session.exerciseLogs
      });
    } catch (e) {
      console.warn("Supabase history sync pending...");
    }

    try {
      await fetch(`${BACKEND_API_BASE}/history`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(session)
      });
    } catch (e) {
      console.warn("Express API history sync pending...");
    }
  }

  // Get weight measurements
  static async getMeasurements(): Promise<BodyMeasurement[]> {
    try {
      const { data, error } = await supabase
        .from("body_measurements")
        .select("*")
        .order("date", { ascending: false });
      if (data && !error && data.length > 0) {
        return data.map((d) => ({
          id: d.id,
          date: d.date,
          weightKg: d.weight_kg,
          waistCm: d.waist_cm,
          chestCm: d.chest_cm,
          armsCm: d.arms_cm,
          thighCm: d.thigh_cm,
          notes: d.notes
        }));
      }
    } catch (e) {
      console.warn("Supabase measurements fetch fallback");
    }

    try {
      const res = await fetch(`${BACKEND_API_BASE}/measurements`);
      if (res.ok) return await res.json();
    } catch (e) {
      // Offline fallback
    }

    const local = localStorage.getItem("aesthetic_weight_logs");
    return local ? JSON.parse(local) : [];
  }
}
