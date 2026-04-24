/*
  # Smart Crop and Loan Advisory Database Schema

  1. New Tables
    - user_profiles: Extended user profile with experience level and preferences
    - crop_predictions: Logs crop prediction requests and results
    - loan_predictions: Logs loan prediction requests and results

  2. Security
    - Enable RLS on all tables
    - Users can only access their own data
*/

-- User Profiles Table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  user_level text NOT NULL CHECK (user_level IN ('beginner', 'intermediate', 'experienced')),
  preferred_language text DEFAULT 'en' CHECK (preferred_language IN ('en', 'ta', 'hi')),
  location text,
  phone text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Crop Predictions Table
CREATE TABLE IF NOT EXISTS crop_predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  land_size numeric NOT NULL,
  soil_type text NOT NULL,
  temperature numeric NOT NULL,
  humidity numeric NOT NULL,
  rainfall numeric NOT NULL,
  location text NOT NULL,
  predicted_crops jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE crop_predictions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own crop predictions"
  ON crop_predictions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own crop predictions"
  ON crop_predictions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Loan Predictions Table
CREATE TABLE IF NOT EXISTS loan_predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  income numeric NOT NULL,
  credit_score integer NOT NULL CHECK (credit_score >= 300 AND credit_score <= 850),
  loan_amount numeric NOT NULL,
  land_size numeric NOT NULL,
  approval_status text NOT NULL CHECK (approval_status IN ('approved', 'rejected', 'conditional')),
  emi_amount numeric NOT NULL DEFAULT 0,
  risk_level text NOT NULL CHECK (risk_level IN ('low', 'medium', 'high')),
  interest_rate numeric NOT NULL DEFAULT 0,
  loan_tenure_months integer DEFAULT 60,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE loan_predictions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own loan predictions"
  ON loan_predictions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own loan predictions"
  ON loan_predictions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_crop_predictions_user_id ON crop_predictions(user_id);
CREATE INDEX IF NOT EXISTS idx_crop_predictions_created_at ON crop_predictions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_loan_predictions_user_id ON loan_predictions(user_id);
CREATE INDEX IF NOT EXISTS idx_loan_predictions_created_at ON loan_predictions(created_at DESC);