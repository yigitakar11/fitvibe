export type Gender = 'male' | 'female';
export type Goal = 'weight_loss' | 'maintenance' | 'weight_gain';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  age: number;
  gender: Gender;
  height_cm: number; // height in centimeters
  weight_kg: number; // weight in kilograms
  goal: Goal;
  activity_level: ActivityLevel;
  target_calories: number;
  target_protein_g: number;
  target_carbs_g: number;
  target_fats_g: number;
  created_at: string;
  updated_at: string;
}

export interface MacroTargets {
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fats: number; // grams
}

export interface FoodEntry {
  id: string;
  user_id: string;
  date: string;
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  food_name: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fats_g: number;
  image_url?: string;
  barcode?: string;
  created_at: string;
}

export interface WorkoutProgram {
  id: string;
  name: string;
  description: string;
  type: 'ppl' | 'upper_lower' | 'full_body' | 'push_pull_legs';
  weeks: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface WorkoutExercise {
  id: string;
  name: string;
  muscle_groups: string[];
  description: string;
  image_url?: string;
  video_url?: string;
  alternatives: string[];
}

export interface UserWorkout {
  id: string;
  user_id: string;
  program_id: string;
  exercise_id: string;
  date: string;
  sets: number;
  reps: number;
  weight_kg?: number;
  duration_minutes?: number;
  notes?: string;
  completed: boolean;
  created_at: string;
}

export interface ProgressMetric {
  id: string;
  user_id: string;
  date: string;
  weight_kg: number;
  body_measurements?: {
    chest_cm?: number;
    waist_cm?: number;
    hips_cm?: number;
    arm_cm?: number;
    leg_cm?: number;
  };
  energy_level: 1 | 2 | 3 | 4 | 5;
  mood: 1 | 2 | 3 | 4 | 5;
  notes?: string;
  created_at: string;
}
