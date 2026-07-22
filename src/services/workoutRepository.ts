import type { WorkoutSessionLog, SetLog, AppSettings } from "../types/workout";

const ACTIVE_SESSION_KEY = "aesthetic_active_session";
const SESSION_HISTORY_KEY = "aesthetic_session_history";
const SETTINGS_KEY = "aesthetic_app_settings";

export const DEFAULT_SETTINGS: AppSettings = {
  restTimerAutoStart: true,
  audioChimeEnabled: true,
  hapticFeedbackEnabled: true,
  defaultRestSeconds: 120
};

export class WorkoutRepository {
  // Active session management
  static saveActiveSession(session: WorkoutSessionLog): void {
    try {
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
    } catch (e) {
      console.error("Failed to save active session", e);
    }
  }

  static getActiveSession(): WorkoutSessionLog | null {
    try {
      const data = localStorage.getItem(ACTIVE_SESSION_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error("Failed to load active session", e);
      return null;
    }
  }

  static clearActiveSession(): void {
    try {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    } catch (e) {
      console.error("Failed to clear active session", e);
    }
  }

  // Completed session history
  static getSessionHistory(): WorkoutSessionLog[] {
    try {
      const data = localStorage.getItem(SESSION_HISTORY_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to load session history", e);
      return [];
    }
  }

  static saveCompletedSession(session: WorkoutSessionLog): void {
    try {
      const history = this.getSessionHistory();
      // Replace existing session if same ID or prepend new
      const filtered = history.filter((s) => s.id !== session.id);
      const updated = [session, ...filtered];
      localStorage.setItem(SESSION_HISTORY_KEY, JSON.stringify(updated));
      this.clearActiveSession();
    } catch (e) {
      console.error("Failed to save completed session", e);
    }
  }

  // Query previous performance for an exercise
  static getLastPerformance(exerciseId: string): SetLog[] | null {
    try {
      const history = this.getSessionHistory();
      for (const session of history) {
        if (session.exerciseLogs && session.exerciseLogs[exerciseId]) {
          const log = session.exerciseLogs[exerciseId];
          const completedSets = log.sets.filter((s) => s.completed && s.reps > 0);
          if (completedSets.length > 0) {
            return completedSets;
          }
        }
      }
      return null;
    } catch (e) {
      console.error("Failed to fetch last performance", e);
      return null;
    }
  }

  // App Settings
  static getSettings(): AppSettings {
    try {
      const data = localStorage.getItem(SETTINGS_KEY);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch (e) {
      return DEFAULT_SETTINGS;
    }
  }

  static saveSettings(settings: AppSettings): void {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error("Failed to save settings", e);
    }
  }
}
