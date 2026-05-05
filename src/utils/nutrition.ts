import { ActivityLevel, Goal, MacroTargets } from '../types';

/**
 * Calculate TDEE (Total Daily Energy Expenditure) using Mifflin-St Jeor formula
 */
export const calculateTDEE = (
  age: number,
  gender: 'male' | 'female',
  heightCm: number,
  weightKg: number,
  activityLevel: ActivityLevel
): number => {
  // Mifflin-St Jeor Formula for BMR
  let bmr: number;

  if (gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }

  // Activity level multipliers
  const activityMultipliers: Record<ActivityLevel, number> = {
    sedentary: 1.2, // Little or no exercise
    light: 1.375, // 1-3 days per week
    moderate: 1.55, // 3-5 days per week
    active: 1.725, // 6-7 days per week
    very_active: 1.9, // Physical job or training twice per day
  };

  const tdee = Math.round(bmr * activityMultipliers[activityLevel]);
  return tdee;
};

/**
 * Calculate macro targets based on goal and TDEE
 */
export const calculateMacroTargets = (
  tdee: number,
  weightKg: number,
  goal: Goal
): MacroTargets => {
  let calorieMultiplier: number;
  let proteinPerKg: number;
  let carbPercentage: number;
  let fatPercentage: number;

  switch (goal) {
    case 'weight_loss':
      // 20% calorie deficit
      calorieMultiplier = 0.8;
      proteinPerKg = 2.0; // Higher protein to preserve muscle
      carbPercentage = 40;
      fatPercentage = 30;
      break;

    case 'weight_gain':
      // 15% calorie surplus
      calorieMultiplier = 1.15;
      proteinPerKg = 1.8;
      carbPercentage = 45;
      fatPercentage = 25;
      break;

    case 'maintenance':
    default:
      calorieMultiplier = 1.0;
      proteinPerKg = 1.6;
      carbPercentage = 45;
      fatPercentage = 25;
      break;
  }

  const targetCalories = Math.round(tdee * calorieMultiplier);
  const targetProtein = Math.round(weightKg * proteinPerKg);

  // Calculate remaining calories for carbs and fats
  const caloriesFromProtein = targetProtein * 4;
  const remainingCalories = targetCalories - caloriesFromProtein;

  const targetCarbs = Math.round(
    (targetCalories * (carbPercentage / 100)) / 4
  );
  const targetFats = Math.round(
    (targetCalories * (fatPercentage / 100)) / 9
  );

  return {
    calories: targetCalories,
    protein: targetProtein,
    carbs: targetCarbs,
    fats: targetFats,
  };
};

/**
 * Calculate BMI
 */
export const calculateBMI = (heightCm: number, weightKg: number): number => {
  const heightM = heightCm / 100;
  return parseFloat((weightKg / (heightM * heightM)).toFixed(1));
};

/**
 * Get BMI category
 */
export const getBMICategory = (
  bmi: number
): 'underweight' | 'normal' | 'overweight' | 'obese' => {
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25) return 'normal';
  if (bmi < 30) return 'overweight';
  return 'obese';
};

/**
 * Format calories and macros for display
 */
export const formatMacros = (
  calories: number,
  protein: number,
  carbs: number,
  fats: number
) => {
  return {
    calories: calories.toLocaleString(),
    protein: `${protein}g`,
    carbs: `${carbs}g`,
    fats: `${fats}g`,
  };
};
