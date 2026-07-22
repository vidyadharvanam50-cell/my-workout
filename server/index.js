import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 3001;

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "https://kfcrelgxvwoqoobwiban.supabase.co";
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_NkCXXEoOeou5e9b_xgFg-g_5-RYDrAl";

export const supabaseServer = createClient(supabaseUrl, supabaseKey);

app.use(cors());
app.use(express.json());

const DB_FILE = path.join(__dirname, 'db.json');

let db = {
  profile: {
    name: "Vidhu Vanam",
    age: 23,
    heightCm: 183,
    startWeightKg: 110.0,
    currentWeightKg: 98.5,
    targetMilestoneKg: 95.0,
    goal: "Body Recomposition (Fat Loss + Muscle Maintenance/Build)",
    programName: "6-Day Push / Pull / Legs Split"
  },
  settings: {
    restTimerAutoStart: true,
    audioChimeEnabled: true,
    hapticFeedbackEnabled: true,
    defaultRestSeconds: 120
  },
  history: [],
  measurements: [
    { id: "m-1", date: "2026-04-01", weightKg: 110.0, waistCm: 104, chestCm: 112, armsCm: 38, thighCm: 68, notes: "Starting weight" },
    { id: "m-2", date: "2026-05-15", weightKg: 105.2, waistCm: 100, chestCm: 111, armsCm: 38.5, thighCm: 66, notes: "Feeling lighter" },
    { id: "m-3", date: "2026-06-20", weightKg: 103.0, waistCm: 97, chestCm: 110, armsCm: 39, thighCm: 65, notes: "Visible waist reduction" },
    { id: "m-4", date: "2026-07-10", weightKg: 100.1, waistCm: 94.5, chestCm: 110, armsCm: 39.5, thighCm: 64, notes: "Close to double digits" },
    { id: "m-5", date: "2026-07-22", weightKg: 98.5, waistCm: 93.0, chestCm: 110.5, armsCm: 40.0, thighCm: 63.5, notes: "Current body recomp checkpoint" }
  ]
};

if (fs.existsSync(DB_FILE)) {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    db = { ...db, ...JSON.parse(raw) };
  } catch (e) {
    console.error("Failed to load db.json, using defaults", e);
  }
}

function saveDB() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  } catch (e) {
    console.error("Failed to write db.json", e);
  }
}

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    server: 'Aesthetic Workout Companion Backend API',
    supabaseConnected: Boolean(supabaseUrl),
    time: new Date().toISOString()
  });
});

app.get('/api/profile', (req, res) => {
  res.json(db.profile);
});

app.put('/api/profile', (req, res) => {
  db.profile = { ...db.profile, ...req.body };
  saveDB();
  res.json(db.profile);
});

app.get('/api/settings', (req, res) => {
  res.json(db.settings);
});

app.put('/api/settings', (req, res) => {
  db.settings = { ...db.settings, ...req.body };
  saveDB();
  res.json(db.settings);
});

app.get('/api/history', (req, res) => {
  res.json(db.history);
});

app.post('/api/history', (req, res) => {
  const session = req.body;
  db.history = [session, ...db.history.filter(s => s.id !== session.id)];
  saveDB();
  res.json({ status: 'success', session });
});

app.get('/api/measurements', (req, res) => {
  res.json(db.measurements);
});

app.post('/api/measurements', (req, res) => {
  const entry = { id: `m-${Date.now()}`, ...req.body };
  db.measurements = [entry, ...db.measurements];
  db.profile.currentWeightKg = entry.weightKg;
  saveDB();
  res.json(entry);
});

app.listen(PORT, () => {
  console.log(`🚀 Express Backend Server running on http://localhost:${PORT}`);
  console.log(`⚡ Supabase URL: ${supabaseUrl}`);
});
