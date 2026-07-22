-- SQL Schema for Supabase Cloud Database (Aesthetic Gym Companion)

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL DEFAULT 'Vidhu Vanam',
    age INT DEFAULT 23,
    height_cm INT DEFAULT 183,
    start_weight_kg NUMERIC(5,2) DEFAULT 110.0,
    current_weight_kg NUMERIC(5,2) DEFAULT 98.5,
    target_milestone_kg NUMERIC(5,2) DEFAULT 95.0,
    goal TEXT DEFAULT 'Body Recomposition',
    program_name TEXT DEFAULT '6-Day Push / Pull / Legs Split',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Workout History Table
CREATE TABLE IF NOT EXISTS public.workout_history (
    id TEXT PRIMARY KEY,
    day TEXT NOT NULL,
    date TEXT NOT NULL,
    completed_at TIMESTAMPTZ DEFAULT NOW(),
    exercise_logs JSONB NOT NULL DEFAULT '{}'::jsonb
);

-- 3. Body Measurements Table
CREATE TABLE IF NOT EXISTS public.body_measurements (
    id TEXT PRIMARY KEY,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    weight_kg NUMERIC(5,2) NOT NULL,
    waist_cm NUMERIC(5,2),
    chest_cm NUMERIC(5,2),
    arms_cm NUMERIC(5,2),
    thigh_cm NUMERIC(5,2),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. User Settings Table
CREATE TABLE IF NOT EXISTS public.settings (
    id INT PRIMARY KEY DEFAULT 1,
    rest_timer_auto_start BOOLEAN DEFAULT TRUE,
    audio_chime_enabled BOOLEAN DEFAULT TRUE,
    haptic_feedback_enabled BOOLEAN DEFAULT TRUE,
    default_rest_seconds INT DEFAULT 120
);

-- Insert Default Profile for Vidhu Vanam
INSERT INTO public.profiles (name, age, height_cm, start_weight_kg, current_weight_kg, target_milestone_kg)
VALUES ('Vidhu Vanam', 23, 183, 110.0, 98.5, 95.0)
ON CONFLICT DO NOTHING;
