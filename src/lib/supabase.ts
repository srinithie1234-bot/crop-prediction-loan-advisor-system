import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface UserProfile {
  id: string;
  full_name: string;
  user_level: 'beginner' | 'intermediate' | 'experienced';
  preferred_language: 'en' | 'ta' | 'hi';
  location?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface CropPrediction {
  id: string;
  user_id: string;
  land_size: number;
  soil_type: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  location: string;
  predicted_crops: Array<{
    crop: string;
    confidence: number;
    suitability: string;
    expectedYield: string;
    season: string;
    waterRequirement: string;
    profitability: string;
  }>;
  created_at: string;
}

export interface LoanPrediction {
  id: string;
  user_id: string;
  income: number;
  credit_score: number;
  loan_amount: number;
  land_size: number;
  approval_status: 'approved' | 'rejected' | 'conditional';
  emi_amount: number;
  risk_level: 'low' | 'medium' | 'high';
  interest_rate: number;
  loan_tenure_months: number;
  created_at: string;
}
